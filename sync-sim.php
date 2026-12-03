<?php
/**
 * sync-sim.php
 * Đồng bộ toàn bộ mã mô phỏng + dữ liệu nhẹ (~4 MB, không kèm texture/mapgeo/skn/audio)
 * và trích xuất chính xác thời lượng hoạt ảnh (.anm) vào relay-server/sim/
 * để Server Render chạy 100% Authoritative Dedicated Server độc lập.
 */

$root = dirname(__DIR__);
$simDir = __DIR__ . '/sim';
$dataDir = "$simDir/data";
$jsDir = "$simDir/assets/js";

function ensureDir(string $path): void {
    if (!is_dir($path)) mkdir($path, 0777, true);
}

function copyFileClean(string $src, string $dst): void {
    if (!is_file($src)) {
        fwrite(STDERR, "WARN missing: $src\n");
        return;
    }
    ensureDir(dirname($dst));
    copy($src, $dst);
}

function readAnmDuration(string $path): ?float {
    $raw = @file_get_contents($path);
    if ($raw === false || strlen($raw) < 40) return null;
    $magic = substr($raw, 0, 8);
    $ver = unpack('V', substr($raw, 8, 4))[1];
    if ($magic === 'r3d2canm') {
        $maxTime = unpack('g', substr($raw, 36, 4))[1];
        return ($maxTime > 0 && is_finite($maxTime)) ? round($maxTime, 4) : 1.0;
    }
    if ($magic === 'r3d2anmd' && ($ver === 5 || $ver === 4)) {
        $frameCount = unpack('V', substr($raw, 32, 4))[1];
        $frameDelay = unpack('g', substr($raw, 36, 4))[1];
        if (!($frameDelay > 0 && is_finite($frameDelay))) $frameDelay = 1.0 / 30.0;
        $dur = max(0.05, ($frameCount - 1) * $frameDelay);
        return round($dur, 4);
    }
    return null;
}

ensureDir($dataDir);
ensureDir($jsDir);

// 1. Trích xuất thời lượng chuẩn từ tất cả file .anm (4 tướng + lính)
$clipDurations = [];
$champDirs = [
    'Yasuo'   => "$root/assets/champions/yasuo/anim",
    'Soraka'  => "$root/assets/champions/soraka/anim",
    'Leblanc' => "$root/assets/champions/leblanc/anim",
    'LeeSin'  => "$root/assets/champions/leesin/anim",
];
foreach ($champDirs as $prefix => $dir) {
    foreach (glob("$dir/*.anm") ?: [] as $anm) {
        $name = pathinfo($anm, PATHINFO_FILENAME);
        $dur = readAnmDuration($anm);
        if ($dur !== null) {
            $clipDurations["{$prefix}_{$name}"] = $dur;
        }
    }
}
// Minion animation durations from minion_types.json
$minionTypesPath = "$root/data/map12/manifests/minion_types.json";
if (is_file($minionTypesPath)) {
    $mt = json_decode(file_get_contents($minionTypesPath), true);
    $types = $mt['types'] ?? [];
    foreach ($types as $team => $byType) {
        foreach ($byType as $type => $def) {
            foreach (($def['anims'] ?? []) as $animName => $relPath) {
                $hash = pathinfo($relPath, PATHINFO_FILENAME);
                $anmPath = "$root/data/map12/models/{$hash}.anm";
                $dur = readAnmDuration($anmPath);
                if ($dur !== null) {
                    $clipDurations["minion_{$team}_{$type}_{$animName}"] = $dur;
                    $clipDurations["minion_{$animName}"] = $dur;
                }
            }
        }
    }
}
file_put_contents("$dataDir/clip-durations.json", json_encode($clipDurations, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
echo "Extracted " . count($clipDurations) . " animation clip durations.\n";

// 2. Tạo bản rút gọn tên mesh VFX của Yasuo (1 KB thay vì 1.9 MB)
$yasuoMeshesPath = "$root/assets/champions/yasuo/vfx/meshes.json";
$stubMeshes = [];
if (is_file($yasuoMeshesPath)) {
    $jm = json_decode(file_get_contents($yasuoMeshesPath), true);
    if (is_array($jm)) {
        foreach (array_keys($jm) as $k) {
            $stubMeshes[$k] = ['pos' => [-1, 0, -1, 1, 0, -1, 0, 1, 1], 'uv' => [0, 0, 1, 0, 0.5, 1]];
        }
    }
}
file_put_contents("$dataDir/yasuo-meshes-stub.json", json_encode($stubMeshes));
copyFileClean("$root/assets/champions/leesin/model/materials.json", "$dataDir/leesin-materials.json");

// 3. Copy dữ liệu bản đồ, navgrid, lính, trang bị & lõi Mayhem
$dataFiles = [
    'data/mayhem/26.23.json' => 'mayhem/26.23.json',
    'data/map12/items-26.23.json' => 'map12/items-26.23.json',
    'data/map12/manifests/manifest_base.json' => 'map12/manifests/manifest_base.json',
    'data/map12/manifests/manifest_bilgewater.json' => 'map12/manifests/manifest_bilgewater.json',
    'data/map12/manifests/manifest_bloom.json' => 'map12/manifests/manifest_bloom.json',
    'data/map12/manifests/minion_types.json' => 'map12/manifests/minion_types.json',
    'data/map12/navgrid/map12.json' => 'map12/navgrid/map12.json',
    'data/map12/navgrid/bilgewater.json' => 'map12/navgrid/bilgewater.json',
];
foreach ($dataFiles as $srcRel => $dstRel) {
    copyFileClean("$root/$srcRel", "$dataDir/$dstRel");
}

// 4. Copy dữ liệu Data Dragon cache (chỉ bản vi_VN mới nhất + 4 tướng hỗ trợ)
$ddCache = "$root/cache/ddragon";
$versions = is_file("$ddCache/versions.json") ? json_decode(file_get_contents("$ddCache/versions.json"), true) : ['16.23.1'];
$ver = $versions[0] ?? '16.23.1';
if (!is_file("$ddCache/champions_{$ver}_vi_VN.json")) {
    $candidates = glob("$ddCache/champions_*_vi_VN.json");
    if ($candidates) {
        sort($candidates);
        if (preg_match('/champions_([^_]+)_vi_VN\.json$/', end($candidates), $m)) $ver = $m[1];
    }
}
ensureDir("$dataDir/ddragon");
file_put_contents("$dataDir/ddragon/version.json", json_encode(['version' => $ver, 'lang' => 'vi_VN']));
copyFileClean("$ddCache/versions.json", "$dataDir/ddragon/versions.json");
copyFileClean("$ddCache/champions_{$ver}_vi_VN.json", "$dataDir/ddragon/champions.json");
copyFileClean("$ddCache/items_{$ver}_vi_VN.json", "$dataDir/ddragon/items.json");
copyFileClean("$ddCache/summoner_{$ver}_vi_VN.json", "$dataDir/ddragon/summoner.json");
foreach (['Yasuo', 'Soraka', 'Leblanc', 'LeeSin'] as $cid) {
    copyFileClean("$ddCache/champ_{$cid}_{$ver}_vi_VN.json", "$dataDir/ddragon/champ_{$cid}.json");
}

// 5. Tự động quét & copy toàn bộ mã nguồn JS mô phỏng (tự bắt các module mới như RivalDefense, SiegeForecast...)
$stubbedModules = [
    'engine/three.js',
    'engine/parsers/SknParser.js',
    'engine/parsers/SklParser.js',
    'engine/parsers/AnmParser.js',
    'engine/Map3DEngine.js',
    'engine/AbilityRange.js',
    'engine/AugmentVfx.js',
    'engine/AugmentPresence.js',
    'engine/StructureEffects.js',
    'engine/HealthRelics.js',
    'engine/MasteryEmote.js',
    'engine/PracticeTargets.js',
    'engine/PracticeRankFeedback.js',
    'engine/CannonEffects.js',
    'engine/EnergyGlow.js',
    'engine/ChampAudio.js',
    'champions/SorakaFx.js',
    'champions/LeblancFx.js',
    'champions/LeeSinFx.js',
];
$stubbedSet = array_flip($stubbedModules);

$coreUiFiles = [
    'core/util.js', 'core/data.js', 'core/modes.js', 'core/augment-effects.js', 'core/mayhem.js',
    'core/yasuo.js', 'core/soraka.js', 'core/leblanc.js', 'core/leesin.js', 'core/stats.js', 'core/state.js',
    'ui/shop.js', 'ui/augments.js', 'ui/scoreboard.js',
];

$esmModules = [];
foreach (['engine', 'champions'] as $sub) {
    $files = glob("$root/assets/js/$sub/*.js") ?: [];
    sort($files);
    foreach ($files as $abs) {
        $rel = "$sub/" . basename($abs);
        if (isset($stubbedSet[$rel])) continue;
        $esmModules[] = $rel;
    }
}

$jsFiles = array_merge($coreUiFiles, $esmModules);
foreach ($jsFiles as $rel) {
    copyFileClean("$root/assets/js/$rel", "$jsDir/$rel");
}
file_put_contents("$dataDir/sim-modules.json", json_encode($esmModules, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));

// 6. Tự động kiểm tra toàn bộ đồ thị import ES Module để chắc chắn không thiếu bất kỳ module nào trên Render
$copiedSet = array_flip($esmModules);
$missingImports = [];
foreach ($esmModules as $rel) {
    $src = file_get_contents("$jsDir/$rel");
    if (preg_match_all('/^\s*import\s+.*?\s+from\s+[\'"]([^\'"]+)[\'"]/m', $src, $matches)) {
        foreach ($matches[1] as $spec) {
            $clean = explode('?', $spec)[0];
            $parts = explode('/', dirname($rel));
            foreach (explode('/', $clean) as $seg) {
                if ($seg === '' || $seg === '.') continue;
                if ($seg === '..') array_pop($parts);
                else $parts[] = $seg;
            }
            $resolved = implode('/', $parts);
            if (!isset($copiedSet[$resolved]) && !isset($stubbedSet[$resolved])) {
                $missingImports[] = "$rel -> $resolved";
            }
        }
    }
}
if ($missingImports) {
    fwrite(STDERR, "ERROR: Missing imported modules in sim bundle:\n - " . implode("\n - ", $missingImports) . "\n");
    exit(1);
}

// Tính tổng dung lượng thư mục sim/
$totalBytes = 0;
$it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($simDir));
foreach ($it as $file) if ($file->isFile()) $totalBytes += $file->getSize();
echo "Synced relay-server/sim/ OK (version=$ver, esmModules=" . count($esmModules) . ", total=" . round($totalBytes / 1024 / 1024, 2) . " MB, 0 missing imports).\n";
