
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

/* =====================================
   和旬 LOW-POLY JAPANESE VILLAGE
   PART 1 / 4
   場景初始化、地形、道路、河流、石橋
===================================== */


/* =====================================
   1. 基本設定
===================================== */

const container = document.querySelector("#garden-container");

if (!container) {
    throw new Error("找不到 garden-container");
}

const scene = new THREE.Scene();

scene.background = new THREE.Color(0xc8d9cb);

scene.fog = new THREE.Fog(
    0xc8d9cb,
    40,
    110
);


/* =====================================
   2. 攝影機
===================================== */

const camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / container.clientHeight,
    0.1,
    300
);

camera.position.set(35, 32, 38);

camera.lookAt(0, 0, 0);


/* =====================================
   3. WebGL 渲染器
===================================== */

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "high-performance"
});

renderer.setSize(
    container.clientWidth,
    container.clientHeight
);

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

renderer.shadowMap.enabled = true;

renderer.shadowMap.type = THREE.PCFSoftShadowMap;

renderer.outputColorSpace = THREE.SRGBColorSpace;

renderer.toneMapping = THREE.ACESFilmicToneMapping;

renderer.toneMappingExposure = 1.15;

container.appendChild(renderer.domElement);


/* =====================================
   4. OrbitControls
===================================== */

const controls = new OrbitControls(
    camera,
    renderer.domElement
);

controls.enableDamping = true;

controls.dampingFactor = 0.05;

controls.enablePan = true;

controls.enableZoom = true;

controls.minDistance = 12;

controls.maxDistance = 85;

controls.maxPolarAngle = Math.PI / 2.05;

controls.target.set(0, 0, 0);


/* =====================================
   5. 燈光系統
===================================== */

// 環境光

const ambientLight = new THREE.AmbientLight(
    0xffffff,
    1.4
);

scene.add(ambientLight);


// 半球光

const hemisphereLight = new THREE.HemisphereLight(
    0xddeeff,
    0x84916d,
    1.2
);

scene.add(hemisphereLight);


// 太陽光

const sunLight = new THREE.DirectionalLight(
    0xffedce,
    2.5
);

sunLight.position.set(
    25,
    40,
    20
);

sunLight.castShadow = true;

sunLight.shadow.mapSize.width = 2048;

sunLight.shadow.mapSize.height = 2048;

sunLight.shadow.camera.left = -60;

sunLight.shadow.camera.right = 60;

sunLight.shadow.camera.top = 60;

sunLight.shadow.camera.bottom = -60;

sunLight.shadow.bias = -0.0005;

scene.add(sunLight);


// 保存燈光參照，PART 4 日夜切換會使用

const dayNightLights = {
    ambient: ambientLight,
    hemisphere: hemisphereLight,
    sun: sunLight
};


/* =====================================
   6. 材質系統
===================================== */

const materials = {

    grass: new THREE.MeshStandardMaterial({
        color: 0x91ad7e,
        flatShading: true,
        roughness: 1
    }),

    grassDark: new THREE.MeshStandardMaterial({
        color: 0x78976d,
        flatShading: true,
        roughness: 1
    }),

    road: new THREE.MeshStandardMaterial({
        color: 0xc5b69c,
        flatShading: true,
        roughness: 1
    }),

    roadDark: new THREE.MeshStandardMaterial({
        color: 0x9d927f,
        flatShading: true,
        roughness: 1
    }),

    water: new THREE.MeshStandardMaterial({
        color: 0x79b9c3,
        roughness: 0.35,
        metalness: 0.05,
        flatShading: true
    }),

    stone: new THREE.MeshStandardMaterial({
        color: 0xaaa99d,
        flatShading: true,
        roughness: 1
    }),

    wood: new THREE.MeshStandardMaterial({
        color: 0x79553d,
        flatShading: true,
        roughness: 1
    }),

    lantern: new THREE.MeshStandardMaterial({
        color: 0xe8a85c,
        emissive: 0x9b481c,
        emissiveIntensity: 0.15
    })

};


/* =====================================
   7. 村落地形
===================================== */

const groundGeometry = new THREE.PlaneGeometry(
    120,
    120,
    24,
    24
);

const ground = new THREE.Mesh(
    groundGeometry,
    materials.grass
);

ground.rotation.x = -Math.PI / 2;

ground.position.y = -0.15;

ground.receiveShadow = true;

scene.add(ground);


// 村落範圍參數

const VILLAGE_SIZE = 120;

const VILLAGE_RADIUS = 48;


/* =====================================
   8. 草地小丘
===================================== */

function createHill(x, z, size, height) {

    const geometry = new THREE.IcosahedronGeometry(
        size,
        1
    );

    const material = new THREE.MeshStandardMaterial({
        color: 0x91ad7e,
        flatShading: true
    });

    const hill = new THREE.Mesh(
        geometry,
        material
    );

    hill.position.set(
        x,
        height / 2 - 0.3,
        z
    );

    hill.scale.y = height / size;

    hill.receiveShadow = true;

    scene.add(hill);

    return hill;

}


// 四周小丘

createHill(-43, -40, 9, 4);

createHill(43, -42, 10, 5);

createHill(-45, 40, 9, 4);

createHill(43, 42, 8, 3);


/* =====================================
   9. 道路生成系統
===================================== */

function createRoad(
    x,
    z,
    width,
    length,
    rotation = 0
) {

    const road = new THREE.Mesh(
        new THREE.BoxGeometry(
            width,
            0.12,
            length
        ),
        materials.road
    );

    road.position.set(
        x,
        -0.02,
        z
    );

    road.rotation.y = rotation;

    road.receiveShadow = true;

    scene.add(road);

    return road;

}


// 中央主要道路

createRoad(
    0,
    0,
    5,
    95
);


// 左右橫向道路

createRoad(
    0,
    -18,
    85,
    4
);

createRoad(
    0,
    18,
    85,
    4
);


// 村落入口道路

createRoad(
    0,
    48,
    5,
    18
);


// 餐廳方向的支線道路

createRoad(
    10,
    -10,
    4,
    24
);


/* =====================================
   10. 道路石板
===================================== */

function createRoadStones() {

    const stoneGeometry = new THREE.BoxGeometry(
        0.8,
        0.12,
        1.2
    );

    for (let i = -18; i <= 18; i++) {

        const stone = new THREE.Mesh(
            stoneGeometry,
            materials.roadDark
        );

        stone.position.set(
            0,
            0.06,
            i * 2.3
        );

        stone.castShadow = true;

        stone.receiveShadow = true;

        scene.add(stone);

    }

}

createRoadStones();


/* =====================================
   11. 村落河流
===================================== */

const riverGeometry = new THREE.PlaneGeometry(
    120,
    8,
    30,
    5
);

const river = new THREE.Mesh(
    riverGeometry,
    materials.water
);

river.rotation.x = -Math.PI / 2;

river.position.set(
    0,
    0.015,
    -32
);

scene.add(river);


// 保存河流參照，方便後續季節與效果調整

const villageRiver = river;


/* =====================================
   12. 河岸石頭
===================================== */

function createRiverStones() {

    for (let i = 0; i < 55; i++) {

        const size = 0.3 + Math.random() * 0.6;

        const stone = new THREE.Mesh(
            new THREE.DodecahedronGeometry(size, 0),
            materials.stone
        );

        const x = -56 + Math.random() * 112;

        const z = -36 + Math.random() * 8;

        stone.position.set(
            x,
            0.1,
            z
        );

        stone.rotation.set(
            Math.random(),
            Math.random(),
            Math.random()
        );

        stone.castShadow = true;

        stone.receiveShadow = true;

        scene.add(stone);

    }

}

createRiverStones();


/* =====================================
   13. 日式石橋
===================================== */

function createBridge(x, z) {

    const bridge = new THREE.Group();

    bridge.name = "village-bridge";

    bridge.userData = {
        type: "bridge",
        name: "日式石橋",
        description: "連接村落兩岸的日式石橋。"
    };


    // 橋面

    const bridgeDeck = new THREE.Mesh(
        new THREE.BoxGeometry(
            4,
            0.55,
            10
        ),
        materials.stone
    );

    bridgeDeck.position.y = 0.65;

    bridgeDeck.castShadow = true;

    bridgeDeck.receiveShadow = true;

    bridge.add(bridgeDeck);


    // 橋面石板

    for (let i = -3; i <= 3; i++) {

        const tile = new THREE.Mesh(
            new THREE.BoxGeometry(
                3.8,
                0.08,
                1.1
            ),
            materials.roadDark
        );

        tile.position.set(
            0,
            0.96,
            i * 1.3
        );

        bridge.add(tile);

    }


    // 左右橋欄

    for (const side of [-1, 1]) {

        const rail = new THREE.Mesh(
            new THREE.BoxGeometry(
                0.2,
                0.55,
                9
            ),
            materials.wood
        );

        rail.position.set(
            side * 1.8,
            1.15,
            0
        );

        bridge.add(rail);


        // 欄杆柱

        for (let i = -4; i <= 4; i += 2) {

            const pillar = new THREE.Mesh(
                new THREE.BoxGeometry(
                    0.28,
                    0.8,
                    0.28
                ),
                materials.wood
            );

            pillar.position.set(
                side * 1.8,
                1.15,
                i
            );

            bridge.add(pillar);

        }

    }


    // 橋頭石柱

    for (const side of [-1, 1]) {

        const post = new THREE.Mesh(
            new THREE.BoxGeometry(
                0.4,
                1.3,
                0.4
            ),
            materials.stone
        );

        post.position.set(
            side * 1.8,
            0.95,
            -4.5
        );

        bridge.add(post);

    }


    // 整體位置

    bridge.position.set(
        x,
        0,
        z
    );


    // 陰影

    bridge.traverse(object => {

        if (object.isMesh) {

            object.castShadow = true;

            object.receiveShadow = true;

        }

    });

    scene.add(bridge);

    return bridge;

}


// 橋梁跨越河流

const villageBridge = createBridge(
    0,
    -32
);


/* =====================================
   14. 場景中心與建築位置預留
===================================== */

// 村落中心

const villageCenter = new THREE.Vector3(
    0,
    0,
    0
);

controls.target.copy(villageCenter);


// 主餐廳預定位置
// PART 2 會在此座標建立大型日式町屋

const RESTAURANT_POSITION = new THREE.Vector3(
    10,
    0,
    -10
);


// 主餐廳周圍的保留範圍

const RESTAURANT_CLEAR_RADIUS = 12;


// 房屋生成時可以使用此函式避開餐廳

function isNearRestaurant(x, z, extra = 0) {

    const dx = x - RESTAURANT_POSITION.x;

    const dz = z - RESTAURANT_POSITION.z;

    const distance = Math.sqrt(
        dx * dx + dz * dz
    );

    return distance < RESTAURANT_CLEAR_RADIUS + extra;

}




/* =====================================
   15. 村落景觀系統初始化完成
===================================== */

console.log("=================================");

console.log("和旬 Low-Poly 村落 PART 1 載入完成");

console.log("地形：完成");

console.log("道路：完成");

console.log("河流：完成");

console.log("日式石橋：完成");

console.log("主餐廳位置：", RESTAURANT_POSITION);

console.log("=================================");


/* =====================================
   PART 1 END
   下一段接續 PART 2 / 4
===================================== */

/* =====================================
   和旬 LOW-POLY JAPANESE VILLAGE
   PART 2 / 4

   1. 材質與房屋生成
   2. 16 間村落房屋
   3. 大型傳統日式町屋主餐廳
   4. 櫻花庭園
   5. 石燈籠與庭園裝飾

   注意：
   本段接續 PART 1
===================================== */





/* =====================================
   16. 村落房屋材質
===================================== */

const houseColors = [
    0xe8d8b8,
    0xd9c4a0,
    0xc9b99a,
    0xe5c9a8,
    0xd6d0bd,
    0xb9c7b0,
    0xe2d5c5,
    0xcbb9a5
];

const roofColors = [
    0x754d3a,
    0x594438,
    0x8b5540,
    0x6d6254,
    0x3f5148
];

function createHouseMaterial(color) {

    return new THREE.MeshStandardMaterial({
        color,
        flatShading: true,
        roughness: 1
    });

}


/* =====================================
   17. 建立一般日式房屋
===================================== */

function createJapaneseHouse(id, x, z) {

    const house = new THREE.Group();

    house.name = `house-${id}`;

    house.userData = {
        id,
        type: "house",
        title: `村落民居 ${String(id).padStart(2, "0")}`,
        description: "這是一間座落於和旬村落中的日式傳統民居。",
        isMainRestaurant: false
    };

    const wallMaterial = createHouseMaterial(
        houseColors[Math.floor(Math.random() * houseColors.length)]
    );

    const roofMaterial = createHouseMaterial(
        roofColors[Math.floor(Math.random() * roofColors.length)]
    );

    const woodMaterial = createHouseMaterial(0x805638);
    const doorMaterial = createHouseMaterial(0x493629);

    const windowMaterial = new THREE.MeshStandardMaterial({
        color: 0x9ebfc0,
        roughness: 0.4
    });

    // 房屋底座
    const foundation = new THREE.Mesh(
        new THREE.BoxGeometry(4.5, 0.35, 4),
        createHouseMaterial(0xaaa18e)
    );

    foundation.position.y = 0.175;
    house.add(foundation);

    // 房屋主體
    const body = new THREE.Mesh(
        new THREE.BoxGeometry(4, 2.8, 3.5),
        wallMaterial
    );

    body.position.y = 1.75;
    house.add(body);

    // 三角屋頂
    const roof = new THREE.Mesh(
        new THREE.ConeGeometry(3.2, 2.2, 4),
        roofMaterial
    );

    roof.position.y = 4.15;
    roof.rotation.y = Math.PI / 4;

    house.add(roof);

    // 屋脊
    const ridge = new THREE.Mesh(
        new THREE.BoxGeometry(4.5, 0.18, 0.2),
        woodMaterial
    );

    ridge.position.y = 5.15;
    house.add(ridge);

    // 大門
    const door = new THREE.Mesh(
        new THREE.BoxGeometry(0.9, 1.7, 0.12),
        doorMaterial
    );

    door.position.set(0, 0.95, 1.81);
    house.add(door);

    // 門把
    const handle = new THREE.Mesh(
        new THREE.SphereGeometry(0.09, 5, 4),
        createHouseMaterial(0xd5b56d)
    );

    handle.position.set(0.3, 1, 1.9);
    house.add(handle);

    // 窗戶
    for (const side of [-1, 1]) {

        const window = new THREE.Mesh(
            new THREE.BoxGeometry(0.75, 0.85, 0.12),
            windowMaterial
        );

        window.position.set(
            side * 1.25,
            1.85,
            1.81
        );

        house.add(window);

        const frame = new THREE.Mesh(
            new THREE.BoxGeometry(0.9, 0.12, 0.16),
            woodMaterial
        );

        frame.position.set(
            side * 1.25,
            2.3,
            1.88
        );

        house.add(frame);

    }

    house.position.set(x, 0, z);

    house.traverse(object => {

        if (object.isMesh) {

            object.castShadow = true;
            object.receiveShadow = true;

            object.userData.clickable = true;

        }

    });

    scene.add(house);

    return house;

}


/* =====================================
   18. 生成 16 間村落房屋
===================================== */

const villageHouses = [];

const HOUSE_COUNT = 16;

const HOUSE_MIN_DISTANCE = 11;



function isHousePositionValid(x, z) {

 // 避免中央主餐廳
    if (Math.sqrt(x * x + z * z) < 15) {
        return false;
    }

    // 避免河流
    if (z < -35) {
        return false;
    }

    // 避免村落邊界
    if (Math.abs(x) > 40 || Math.abs(z) > 40) {
        return false;
    }

    // 避免南北向中央道路
    if (Math.abs(x) < 4) {
        return false;
    }

    // 避免東西向道路
    if (Math.abs(z - 15) < 3) {
        return false;
    }

    // 避免房屋彼此太近
    for (const house of villageHouses) {

        const dx = house.position.x - x;
        const dz = house.position.z - z;

        if (
            Math.sqrt(dx * dx + dz * dz)
            < HOUSE_MIN_DISTANCE
        ) {
            return false;
        }

    }

    return true;

}


function generateVillageHouses() {

    let attempts = 0;

    while (
        villageHouses.length < HOUSE_COUNT &&
        attempts < 3000
    ) {

        attempts++;

        const angle = Math.random() * Math.PI * 2;

        const distance =
            18 + Math.random() * (VILLAGE_RADIUS - 18);

        const x = Math.cos(angle) * distance;
        const z = Math.sin(angle) * distance;

        if (!isHousePositionValid(x, z)) {
            continue;
        }

        const house = createJapaneseHouse(
            villageHouses.length + 1,
            x,
            z
        );

        house.rotation.y = Math.random() * Math.PI * 2;

        const scale = 0.85 + Math.random() * 0.3;

        house.scale.setScalar(scale);

        villageHouses.push(house);

    }

}

generateVillageHouses();


/* =====================================
   19. 大型町屋材質
===================================== */

const machiyaMaterials = {

    wall: new THREE.MeshStandardMaterial({
        color: 0xd7c4a4,
        flatShading: true,
        roughness: 1
    }),

    darkWall: new THREE.MeshStandardMaterial({
        color: 0x49382e,
        flatShading: true
    }),

    roof: new THREE.MeshStandardMaterial({
        color: 0x303b39,
        flatShading: true,
        roughness: 1
    }),

    wood: new THREE.MeshStandardMaterial({
        color: 0x67432e,
        flatShading: true
    }),

    darkWood: new THREE.MeshStandardMaterial({
        color: 0x38271e,
        flatShading: true
    }),

    stone: new THREE.MeshStandardMaterial({
        color: 0x88877b,
        flatShading: true
    }),

    paper: new THREE.MeshStandardMaterial({
        color: 0xf5e8ca,
        roughness: 0.9
    }),

    gold: new THREE.MeshStandardMaterial({
        color: 0xc6a45f,
        metalness: 0.25,
        roughness: 0.65
    })

};


/* =====================================
   20. 共用建築零件
===================================== */

function addBox(parent, width, height, depth, material, x, y, z) {

    const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(width, height, depth),
        material
    );

    mesh.position.set(x, y, z);

    mesh.castShadow = true;
    mesh.receiveShadow = true;

    parent.add(mesh);

    return mesh;

}


/* =====================================
   21. 建立大型日式町屋主餐廳
===================================== */

const mainRestaurant = new THREE.Group();

mainRestaurant.name = "washun-main-restaurant";

mainRestaurant.userData = {

    id: "main-restaurant",

    type: "restaurant",

    title: "和旬・日式料理",

    description:
        "村落中央的大型傳統日式町屋，以深色木構、典雅瓦屋頂及櫻花庭園構成。歡迎進入和旬，品味四季旬味料理。",

    isMainRestaurant: true

};


// 主餐廳底座
addBox(
    mainRestaurant,
    15,
    0.6,
    11,
    machiyaMaterials.stone,
    0,
    0.3,
    0
);


// 主建築牆面
addBox(
    mainRestaurant,
    13,
    5.2,
    9,
    machiyaMaterials.wall,
    0,
    3.2,
    0
);


// 正面木質門面
addBox(
    mainRestaurant,
    9,
    3.8,
    0.3,
    machiyaMaterials.darkWood,
    0,
    2.5,
    4.65
);


// 左右牆面木柱
for (const x of [-6, -3, 3, 6]) {

    addBox(
        mainRestaurant,
        0.22,
        5.2,
        0.3,
        machiyaMaterials.wood,
        x,
        3.2,
        4.7
    );

}


// 主入口大門
addBox(
    mainRestaurant,
    2.5,
    3.4,
    0.25,
    machiyaMaterials.darkWood,
    0,
    2,
    4.9
);


// 門上裝飾橫樑
addBox(
    mainRestaurant,
    3.4,
    0.25,
    0.4,
    machiyaMaterials.gold,
    0,
    3.85,
    4.9
);


// 日式紙門
for (const x of [-3.2, 3.2]) {

    addBox(
        mainRestaurant,
        2.3,
        2.6,
        0.15,
        machiyaMaterials.paper,
        x,
        2.1,
        4.87
    );

    // 紙門木框
    addBox(
        mainRestaurant,
        0.12,
        2.8,
        0.2,
        machiyaMaterials.wood,
        x - 1.15,
        2.1,
        4.95
    );

    addBox(
        mainRestaurant,
        0.12,
        2.8,
        0.2,
        machiyaMaterials.wood,
        x + 1.15,
        2.1,
        4.95
    );

}


/* =====================================
   主餐廳日式雙斜面屋頂
===================================== */

// 屋頂材質
const roofMaterial = machiyaMaterials.roof;

// 屋頂參數
const roofWidth = 16;
const roofDepth = 12;
const roofHeight = 3.2;
const roofBaseY = 5.7;

// 屋脊位置
const ridgeY = roofBaseY + roofHeight;

// 左側斜屋頂
const leftRoofGeometry = new THREE.BufferGeometry();

const leftVertices = new Float32Array([
    -roofWidth / 2, roofBaseY, -roofDepth / 2,
    0, ridgeY, -roofDepth / 2,
    0, ridgeY, roofDepth / 2,

    -roofWidth / 2, roofBaseY, -roofDepth / 2,
    0, ridgeY, roofDepth / 2,
    -roofWidth / 2, roofBaseY, roofDepth / 2
]);

leftRoofGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(leftVertices, 3)
);

leftRoofGeometry.computeVertexNormals();

const leftRoof = new THREE.Mesh(
    leftRoofGeometry,
    roofMaterial
);

leftRoof.material.side = THREE.DoubleSide;

leftRoof.castShadow = true;
leftRoof.receiveShadow = true;

mainRestaurant.add(leftRoof);


// 右側斜屋頂
const rightRoofGeometry = new THREE.BufferGeometry();

const rightVertices = new Float32Array([
    0, ridgeY, -roofDepth / 2,
    roofWidth / 2, roofBaseY, -roofDepth / 2,
    roofWidth / 2, roofBaseY, roofDepth / 2,

    0, ridgeY, -roofDepth / 2,
    roofWidth / 2, roofBaseY, roofDepth / 2,
    0, ridgeY, roofDepth / 2
]);

rightRoofGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(rightVertices, 3)
);

rightRoofGeometry.computeVertexNormals();

const rightRoof = new THREE.Mesh(
    rightRoofGeometry,
    roofMaterial
);

rightRoof.material.side = THREE.DoubleSide;

rightRoof.castShadow = true;
rightRoof.receiveShadow = true;

mainRestaurant.add(rightRoof);





// =====================================
// 屋頂前後兩側三角形封口面
// =====================================

function createRoofTriangle(z) {

    const geometry = new THREE.BufferGeometry();

    const vertices = new Float32Array([

        // 三角形左下角
        -roofWidth / 2,
        roofBaseY,
        z,

        // 三角形右下角
        roofWidth / 2,
        roofBaseY,
        z,

        // 三角形頂端（屋脊）
        0,
        ridgeY,
        z

    ]);

    geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(vertices, 3)
    );

    geometry.setIndex([
        0, 1, 2
    ]);

    geometry.computeVertexNormals();

    const triangle = new THREE.Mesh(
        geometry,
        new THREE.MeshStandardMaterial({
            color: 0x303b39,
            flatShading: true,
            roughness: 1,
            side: THREE.DoubleSide
        })
    );

    triangle.castShadow = true;
    triangle.receiveShadow = true;

    mainRestaurant.add(triangle);

    return triangle;

}


// 前側三角形
createRoofTriangle(roofDepth / 2);


// 後側三角形
createRoofTriangle(-roofDepth / 2);

// 屋脊裝飾
addBox(
    mainRestaurant,
    0.35,
    0.35,
    roofDepth + 0.8,
    machiyaMaterials.darkWood,
    0,
    ridgeY,
    0
);


// 左右屋簷
for (const side of [-1, 1]) {

    addBox(
        mainRestaurant,
        0.25,
        0.2,
        roofDepth + 1,
        machiyaMaterials.darkWood,
        side * (roofWidth / 2),
        roofBaseY,
        0
    );

}


// 前後屋簷
for (const side of [-1, 1]) {

    addBox(
        mainRestaurant,
        roofWidth + 0.5,
        0.2,
        0.25,
        machiyaMaterials.darkWood,
        0,
        roofBaseY,
        side * (roofDepth / 2)
    );

}

// 正面招牌
addBox(
    mainRestaurant,
    3.2,
    1,
    0.2,
    machiyaMaterials.darkWood,
    0,
    4.55,
    5.1
);




// 招牌文字
const signCanvas = document.createElement("canvas");

signCanvas.width = 512;
signCanvas.height = 160;

const signContext = signCanvas.getContext("2d");

signContext.fillStyle = "#38271e";
signContext.fillRect(0, 0, 512, 160);

signContext.fillStyle = "#e6cf9c";
signContext.font = "bold 82px serif";
signContext.textAlign = "center";
signContext.textBaseline = "middle";

signContext.fillText("和旬", 256, 80);

const signTexture = new THREE.CanvasTexture(signCanvas);

signTexture.colorSpace = THREE.SRGBColorSpace;

const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(2.8, 0.85),
    new THREE.MeshBasicMaterial({
        map: signTexture
    })
);

sign.position.set(0, 4.55, 5.22);

mainRestaurant.add(sign);


// 主餐廳位置
mainRestaurant.position.set(0, 0, 0);

mainRestaurant.traverse(object => {

    if (object.isMesh) {

        object.castShadow = true;
        object.receiveShadow = true;

        object.userData.clickable = true;

    }

});

scene.add(mainRestaurant);






/* =====================================
   24. 建立日式石燈籠
===================================== */

const stoneLanterns = [];






/* =====================================
   26. 庭園石板步道
===================================== */

function createGardenPath() {

    const stoneMaterial = new THREE.MeshStandardMaterial({
        color: 0xb8ad99,
        flatShading: true
    });

    for (let i = 0; i < 8; i++) {

        const stone = new THREE.Mesh(
            new THREE.BoxGeometry(
                1.5,
                0.12,
                1.1
            ),
            stoneMaterial
        );

        stone.position.set(
            0,
            0.08,
            8 + i * 1.5
        );

        stone.rotation.y = (Math.random() - 0.5) * 0.15;

        stone.receiveShadow = true;

        scene.add(stone);

    }

}

createGardenPath();


/* =====================================
   27. 主餐廳與庭園建置完成
===================================== */

console.log("和旬大型日式町屋建築完成");

console.log("一般房屋數量：", villageHouses.length);



/* =====================================
   和旬 LOW-POLY JAPANESE VILLAGE
   PART 3-A / 4

   主餐廳櫻花庭園
   石燈籠
   日式庭園造景
   竹籬笆
   庭園石板
===================================== */


/* =====================================
   1. 庭園材質
===================================== */

const gardenMaterials = {

    stone: new THREE.MeshStandardMaterial({
        color: 0xaaa394,
        flatShading: true,
        roughness: 1
    }),

    darkStone: new THREE.MeshStandardMaterial({
        color: 0x77776c,
        flatShading: true
    }),

    wood: new THREE.MeshStandardMaterial({
        color: 0x60432f,
        flatShading: true
    }),

    bamboo: new THREE.MeshStandardMaterial({
        color: 0x78945b,
        flatShading: true
    }),

    pink: new THREE.MeshStandardMaterial({
        color: 0xf2b7c5,
        flatShading: true
    }),

    pinkLight: new THREE.MeshStandardMaterial({
        color: 0xffdce4,
        flatShading: true
    }),

    pinkDark: new THREE.MeshStandardMaterial({
        color: 0xd98da5,
        flatShading: true
    }),

    lantern: new THREE.MeshStandardMaterial({
        color: 0x756b58,
        flatShading: true
    }),

    lanternLight: new THREE.MeshStandardMaterial({
        color: 0xffd58a,
        emissive: 0xffa52e,
        emissiveIntensity: 0.8
    })

};


/* =====================================
   2. 櫻花樹生成系統
===================================== */

const sakuraTrees = [];

function createSakuraTree(x, z, scale = 1) {

    const tree = new THREE.Group();

    // 樹幹

    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(
            0.18,
            0.3,
            3.2,
            5
        ),
        gardenMaterials.wood
    );

    trunk.position.y = 1.6;

    tree.add(trunk);


    // 樹枝

    for (let i = 0; i < 4; i++) {

        const branch = new THREE.Mesh(
            new THREE.CylinderGeometry(
                0.07,
                0.13,
                1.5,
                5
            ),
            gardenMaterials.wood
        );

        branch.position.set(
            Math.cos(i * Math.PI / 2) * 0.55,
            2.8,
            Math.sin(i * Math.PI / 2) * 0.55
        );

        branch.rotation.z =
            (Math.random() - 0.5) * 1.2;

        branch.rotation.x =
            (Math.random() - 0.5) * 1.2;

        tree.add(branch);

    }


    // 櫻花樹冠

    const blossomMaterials = [
        gardenMaterials.pink,
        gardenMaterials.pinkLight,
        gardenMaterials.pinkDark
    ];

    const blossomPositions = [

        [0, 3.8, 0],

        [-0.9, 3.4, 0.3],

        [0.9, 3.5, 0.2],

        [0, 3.5, -0.9],

        [0.2, 3.4, 0.9],

        [-0.6, 4.1, -0.5],

        [0.7, 4.1, -0.4]

    ];


    blossomPositions.forEach((position, index) => {

        const blossom = new THREE.Mesh(
            new THREE.IcosahedronGeometry(
                0.85,
                1
            ),
            blossomMaterials[
                index % blossomMaterials.length
            ]
        );

        blossom.position.set(
            position[0],
            position[1],
            position[2]
        );

        blossom.scale.set(
            1.1,
            0.85,
            1
        );

        tree.add(blossom);

    });


    tree.position.set(x, 0, z);

    tree.scale.setScalar(scale);


    tree.traverse(object => {

        if (object.isMesh) {

            object.castShadow = true;

            object.receiveShadow = true;

        }

    });


    scene.add(tree);

    sakuraTrees.push(tree);

    return tree;

}


/* =====================================
   3. 主餐廳櫻花庭園配置
===================================== */

// 主餐廳周圍櫻花樹

function createRestaurantSakuraGarden() {

    const positions = [

        [-10, -8, 1.2],

        [10, -8, 1.1],

        [-11, 7, 1.0],

        [11, 7, 1.15],

        [-7, 12, 0.85],

        [7, 12, 0.9]

    ];

    positions.forEach(position => {

        createSakuraTree(
            position[0],
            position[1],
            position[2]
        );

    });

}


/* =====================================
   4. 日式石燈籠
===================================== */



function createStoneLantern(x, z, scale = 1) {

    const lantern = new THREE.Group();


    // 石燈籠底座

    const base = new THREE.Mesh(
        new THREE.BoxGeometry(
            1.2,
            0.25,
            1.2
        ),
        gardenMaterials.darkStone
    );

    base.position.y = 0.125;

    lantern.add(base);


    // 燈籠底部

    const lower = new THREE.Mesh(
        new THREE.CylinderGeometry(
            0.45,
            0.6,
            0.35,
            5
        ),
        gardenMaterials.stone
    );

    lower.position.y = 0.45;

    lantern.add(lower);


    // 燈籠柱子

    const pillar = new THREE.Mesh(
        new THREE.BoxGeometry(
            0.32,
            1.2,
            0.32
        ),
        gardenMaterials.lantern
    );

    pillar.position.y = 1.2;

    lantern.add(pillar);


    // 發光燈室

    const lightBox = new THREE.Mesh(
        new THREE.BoxGeometry(
            0.9,
            0.75,
            0.9
        ),
        gardenMaterials.lanternLight
    );

    lightBox.position.y = 2.15;

    lantern.add(lightBox);


    // 燈籠屋頂

    const roof = new THREE.Mesh(
        new THREE.ConeGeometry(
            0.9,
            0.55,
            4
        ),
        gardenMaterials.darkStone
    );

    roof.position.y = 2.8;

    roof.rotation.y = Math.PI / 4;

    lantern.add(roof);


    // 頂部裝飾

    const ornament = new THREE.Mesh(
        new THREE.SphereGeometry(
            0.13,
            5,
            4
        ),
        gardenMaterials.stone
    );

    ornament.position.y = 3.15;

    lantern.add(ornament);


    lantern.position.set(x, 0, z);

    lantern.scale.setScalar(scale);


    lantern.traverse(object => {

        if (object.isMesh) {

            object.castShadow = true;

            object.receiveShadow = true;

        }

    });


    scene.add(lantern);

    stoneLanterns.push(lantern);

    return lantern;

}


/* =====================================
   5. 石燈籠庭園配置
===================================== */

function generateRestaurantLanterns() {

    createStoneLantern(-6, -5, 0.9);

    createStoneLantern(6, -5, 0.9);

    createStoneLantern(-9, 5, 0.8);

    createStoneLantern(9, 5, 0.8);

}


/* =====================================
   6. 日式庭園石板
===================================== */

const gardenPath = [];

function createGardenStone(x, z, scale = 1) {

    const stone = new THREE.Mesh(
        new THREE.BoxGeometry(
            1.2 * scale,
            0.16,
            0.9 * scale
        ),
        gardenMaterials.stone
    );

    stone.position.set(
        x,
        0.08,
        z
    );

    stone.rotation.y =
        (Math.random() - 0.5) * 0.35;

    stone.castShadow = true;

    stone.receiveShadow = true;

    scene.add(stone);

    gardenPath.push(stone);

    return stone;

}


/* =====================================
   7. 餐廳入口石板道路
===================================== */

function createRestaurantStonePath() {

    for (let i = 0; i < 9; i++) {

        createGardenStone(
            0,
            8 + i * 1.25,
            1 + Math.random() * 0.2
        );

    }

}


/* =====================================
   8. 竹籬笆
===================================== */

const bambooFences = [];

function createBambooFence(x, z, length, rotation = 0) {

    const fence = new THREE.Group();


    // 竹子橫桿

    for (let y = 0; y < 2; y++) {

        const horizontal = new THREE.Mesh(
            new THREE.CylinderGeometry(
                0.09,
                0.09,
                length,
                5
            ),
            gardenMaterials.wood
        );

        horizontal.rotation.z = Math.PI / 2;

        horizontal.position.y =
            0.8 + y * 0.65;

        fence.add(horizontal);

    }


    // 竹子直柱

    const count = Math.max(
        2,
        Math.floor(length / 1.3)
    );

    for (let i = 0; i <= count; i++) {

        const pillar = new THREE.Mesh(
            new THREE.CylinderGeometry(
                0.1,
                0.14,
                1.9,
                5
            ),
            gardenMaterials.bamboo
        );

        pillar.position.set(
            -length / 2 + i * (length / count),
            0.95,
            0
        );

        fence.add(pillar);

    }


    fence.position.set(x, 0, z);

    fence.rotation.y = rotation;


    fence.traverse(object => {

        if (object.isMesh) {

            object.castShadow = true;

        }

    });


    scene.add(fence);

    bambooFences.push(fence);

    return fence;

}


/* =====================================
   9. 餐廳庭園竹籬笆配置
===================================== */

function createRestaurantFences() {

    createBambooFence(
        -12,
        -1,
        9
    );

    createBambooFence(
        12,
        -1,
        9
    );

    createBambooFence(
        -12,
        9,
        7
    );

    createBambooFence(
        12,
        9,
        7
    );

}


/* =====================================
   10. 庭園裝飾石頭
===================================== */

function createGardenRocks() {

    const positions = [

        [-5, 3],

        [5, 3],

        [-8, -3],

        [8, -3],

        [-4, 11],

        [4, 11],

        [-13, 4],

        [13, 4]

    ];


    positions.forEach((position, index) => {

        const rock = new THREE.Mesh(
            new THREE.DodecahedronGeometry(
                0.5 + Math.random() * 0.4,
                0
            ),
            gardenMaterials.stone
        );

        rock.position.set(
            position[0],
            0.3,
            position[1]
        );

        rock.rotation.set(
            Math.random(),
            Math.random(),
            Math.random()
        );

        rock.scale.y = 0.7;

        rock.castShadow = true;

        rock.receiveShadow = true;

        scene.add(rock);

    });

}


/* =====================================
   11. 庭園植物
===================================== */

function createGardenBush(x, z, scale = 1) {

    const bush = new THREE.Group();

    const colors = [

        0x547b4d,

        0x6d955f,

        0x789f6b

    ];


    for (let i = 0; i < 4; i++) {

        const leaf = new THREE.Mesh(
            new THREE.IcosahedronGeometry(
                0.65,
                0
            ),
            new THREE.MeshStandardMaterial({
                color: colors[i % colors.length],
                flatShading: true
            })
        );

        leaf.position.set(
            (Math.random() - 0.5) * 0.8,
            0.6 + Math.random() * 0.35,
            (Math.random() - 0.5) * 0.8
        );

        leaf.scale.set(
            1,
            0.8,
            1
        );

        bush.add(leaf);

    }


    bush.position.set(x, 0, z);

    bush.scale.setScalar(scale);

    bush.traverse(object => {

        if (object.isMesh) {

            object.castShadow = true;

        }

    });

    scene.add(bush);

    return bush;

}


/* =====================================
   12. 庭園灌木配置
===================================== */

function generateGardenBushes() {

    const positions = [

        [-8, -7],

        [8, -7],

        [-13, 7],

        [13, 7],

        [-5, 13],

        [5, 13],

        [-14, 0],

        [14, 0]

    ];

    positions.forEach((position, index) => {

        createGardenBush(
            position[0],
            position[1],
            0.8 + Math.random() * 0.4
        );

    });

}


/* =====================================
   13. 執行庭園生成
===================================== */

function generateRestaurantGarden() {

    createRestaurantSakuraGarden();

    generateRestaurantLanterns();

    createRestaurantStonePath();

    createRestaurantFences();

    createGardenRocks();

    generateGardenBushes();

    console.log("和旬主餐廳櫻花庭園生成完成！");

}


// 建立主餐廳庭園

generateRestaurantGarden();


/* =====================================
   PART 3-A 完成

   已建立：
   1. 櫻花樹
   2. 石燈籠
   3. 入口石板道路
   4. 竹籬笆
   5. 庭園裝飾石頭
   6. 庭園灌木

   下一段 PART 3-B：
   村落房屋、樹木、村民與互動整合
===================================== */

/* =====================================
   和旬 LOW-POLY JAPANESE VILLAGE
   PART 3-B / 4

   村落自然景觀系統
   1. 大型樹木
   2. 日式松樹
   3. 灌木與草叢
   4. 野花
   5. 木製告示牌
===================================== */


/* =====================================
   14. 村落景觀材質
===================================== */

const villageNatureMaterials = {

    trunk: new THREE.MeshStandardMaterial({
        color: 0x694831,
        flatShading: true
    }),

    trunkDark: new THREE.MeshStandardMaterial({
        color: 0x493629,
        flatShading: true
    }),

    leafDark: new THREE.MeshStandardMaterial({
        color: 0x365b43,
        flatShading: true
    }),

    leaf: new THREE.MeshStandardMaterial({
        color: 0x567c4c,
        flatShading: true
    }),

    leafLight: new THREE.MeshStandardMaterial({
        color: 0x88a66b,
        flatShading: true
    }),

    bamboo: new THREE.MeshStandardMaterial({
        color: 0x819b59,
        flatShading: true
    }),

    flowerWhite: new THREE.MeshStandardMaterial({
        color: 0xf5ead9,
        flatShading: true
    }),

    flowerYellow: new THREE.MeshStandardMaterial({
        color: 0xeac66c,
        flatShading: true
    }),

    flowerPink: new THREE.MeshStandardMaterial({
        color: 0xe9a6b7,
        flatShading: true
    }),

    signWood: new THREE.MeshStandardMaterial({
        color: 0x60432e,
        flatShading: true
    })

};


/* =====================================
   15. 村落大型樹木
===================================== */

const villageTrees = [];

function createVillageTree(x, z, scale = 1) {

    const tree = new THREE.Group();

    tree.name = "village-tree";

    tree.userData = {
        type: "tree",
        title: "村落樹木",
        description: "村落周圍的自然景觀樹木。"
    };


    // 樹幹

    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(
            0.25,
            0.4,
            4,
            5
        ),
        villageNatureMaterials.trunk
    );

    trunk.position.y = 2;

    tree.add(trunk);


    // 樹冠

    const crownPositions = [

        [0, 4.5, 0],

        [-1.1, 4.2, 0.3],

        [1.1, 4.3, 0.2],

        [0, 4.4, -1.1],

        [0.2, 4.3, 1.1],

        [-0.6, 5.2, -0.5],

        [0.7, 5.1, 0.4]

    ];


    crownPositions.forEach((position, index) => {

        const crown = new THREE.Mesh(
            new THREE.IcosahedronGeometry(
                1.1,
                1
            ),
            index % 2 === 0
                ? villageNatureMaterials.leaf
                : villageNatureMaterials.leafLight
        );

        crown.position.set(
            position[0],
            position[1],
            position[2]
        );

        crown.scale.set(
            1.1,
            0.85,
            1
        );

        tree.add(crown);

    });


    tree.position.set(x, 0, z);

    tree.scale.setScalar(scale);


    tree.traverse(object => {

        if (object.isMesh) {

            object.castShadow = true;
            object.receiveShadow = true;

        }

    });


    scene.add(tree);

    villageTrees.push(tree);

    return tree;

}


/* =====================================
   16. 村落大型樹木配置
===================================== */

function generateVillageTrees() {

    const positions = [

        [-42, -22, 1.3],

        [42, -20, 1.2],

        [-40, 20, 1.4],

        [40, 25, 1.3],

        [-30, 38, 1.1],

        [30, 40, 1.2],

        [-20, -43, 1.0],

        [22, -43, 1.1]

    ];


    positions.forEach(position => {

        createVillageTree(
            position[0],
            position[1],
            position[2]
        );

    });

}


/* =====================================
   17. 日式松樹
===================================== */

const villagePineTrees = [];

function createPineTree(x, z, scale = 1) {

    const pine = new THREE.Group();

    pine.name = "village-pine-tree";


    // 樹幹

    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(
            0.18,
            0.28,
            3.2,
            5
        ),
        villageNatureMaterials.trunkDark
    );

    trunk.position.y = 1.6;

    pine.add(trunk);


    // 松樹層次

    const layers = [

        {
            y: 2.5,
            radius: 1.6,
            height: 1.7
        },

        {
            y: 3.6,
            radius: 1.35,
            height: 1.6
        },

        {
            y: 4.6,
            radius: 1.05,
            height: 1.5
        },

        {
            y: 5.5,
            radius: 0.7,
            height: 1.3
        }

    ];


    layers.forEach((layer, index) => {

        const leaves = new THREE.Mesh(
            new THREE.ConeGeometry(
                layer.radius,
                layer.height,
                5
            ),
            index % 2 === 0
                ? villageNatureMaterials.leafDark
                : villageNatureMaterials.leaf
        );

        leaves.position.y = layer.y;

        leaves.rotation.y = Math.PI / 5;

        pine.add(leaves);

    });


    pine.position.set(x, 0, z);

    pine.scale.setScalar(scale);


    pine.traverse(object => {

        if (object.isMesh) {

            object.castShadow = true;
            object.receiveShadow = true;

        }

    });


    scene.add(pine);

    villagePineTrees.push(pine);

    return pine;

}


/* =====================================
   18. 松樹配置
===================================== */

function generateVillagePineTrees() {

    const positions = [

        [-35, -10, 1.0],

        [35, -8, 1.1],

        [-34, 30, 0.9],

        [34, 32, 1.0],

        [-18, 42, 0.85],

        [18, 43, 0.9]

    ];


    positions.forEach(position => {

        createPineTree(
            position[0],
            position[1],
            position[2]
        );

    });

}


/* =====================================
   和旬 LOW-POLY JAPANESE VILLAGE
   PART 3-B / 4
   第二段：村落細節景觀
===================================== */


/* =====================================
   19. 村落灌木生成
===================================== */

const villageBushes = [];

function createVillageBush(x, z, scale = 1) {

    const bush = new THREE.Group();

    bush.name = "village-bush";

    const leafMaterials = [
        villageNatureMaterials.leafDark,
        villageNatureMaterials.leaf,
        villageNatureMaterials.leafLight
    ];

    for (let i = 0; i < 5; i++) {

        const leaf = new THREE.Mesh(
            new THREE.IcosahedronGeometry(
                0.65,
                0
            ),
            leafMaterials[i % leafMaterials.length]
        );

        leaf.position.set(
            (Math.random() - 0.5) * 1.2,
            0.45 + Math.random() * 0.35,
            (Math.random() - 0.5) * 1.2
        );

        leaf.scale.set(
            1.1,
            0.8,
            1
        );

        bush.add(leaf);

    }

    bush.position.set(x, 0, z);

    bush.scale.setScalar(scale);

    bush.traverse(object => {

        if (object.isMesh) {

            object.castShadow = true;
            object.receiveShadow = true;

        }

    });

    scene.add(bush);

    villageBushes.push(bush);

    return bush;

}


/* =====================================
   20. 村落灌木配置
===================================== */

function generateVillageBushes() {

    const positions = [

        [-38, -5],
        [38, 5],

        [-42, 12],
        [42, 15],

        [-28, 35],
        [28, 36],

        [-22, -39],
        [24, -40],

        [-45, 30],
        [45, 32],

        [-32, 10],
        [32, 12]

    ];

    positions.forEach(position => {

        createVillageBush(
            position[0],
            position[1],
            0.8 + Math.random() * 0.5
        );

    });

}


/* =====================================
   21. 草叢生成
===================================== */

const villageGrass = [];

function createGrassCluster(x, z, scale = 1) {

    const grass = new THREE.Group();

    grass.name = "village-grass";

    const grassMaterials = [

        villageNatureMaterials.leafDark,
        villageNatureMaterials.leaf,
        villageNatureMaterials.leafLight

    ];

    for (let i = 0; i < 5; i++) {

        const blade = new THREE.Mesh(
            new THREE.ConeGeometry(
                0.16,
                0.9 + Math.random() * 0.5,
                3
            ),
            grassMaterials[i % grassMaterials.length]
        );

        blade.position.set(
            (Math.random() - 0.5) * 0.7,
            0.35,
            (Math.random() - 0.5) * 0.7
        );

        blade.rotation.z =
            (Math.random() - 0.5) * 0.35;

        grass.add(blade);

    }

    grass.position.set(x, 0, z);

    grass.scale.setScalar(scale);

    scene.add(grass);

    villageGrass.push(grass);

    return grass;

}


/* =====================================
   22. 村落草叢配置
===================================== */

function generateVillageGrass() {

    for (let i = 0; i < 45; i++) {

        const angle = Math.random() * Math.PI * 2;

        const distance = 25 + Math.random() * 22;

        const x = Math.cos(angle) * distance;

        const z = Math.sin(angle) * distance;

        // 避開河流
        if (z < -35) continue;

        // 避開中央建築
        if (Math.sqrt(x * x + z * z) < 18) continue;

        createGrassCluster(
            x,
            z,
            0.65 + Math.random() * 0.5
        );

    }

}


/* =====================================
   23. 村落野花
===================================== */

const villageFlowers = [];

function createVillageFlower(x, z, colorMaterial) {

    const flower = new THREE.Group();

    flower.name = "village-flower";

    // 花莖

    const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(
            0.035,
            0.05,
            0.55,
            4
        ),
        villageNatureMaterials.leafDark
    );

    stem.position.y = 0.275;

    flower.add(stem);


    // 花朵

    const center = new THREE.Mesh(
        new THREE.SphereGeometry(
            0.12,
            5,
            4
        ),
        villageNatureMaterials.flowerYellow
    );

    center.position.y = 0.6;

    flower.add(center);


    // 花瓣

    for (let i = 0; i < 5; i++) {

        const petal = new THREE.Mesh(
            new THREE.IcosahedronGeometry(
                0.16,
                0
            ),
            colorMaterial
        );

        const angle = i * Math.PI * 2 / 5;

        petal.position.set(
            Math.cos(angle) * 0.19,
            0.6,
            Math.sin(angle) * 0.19
        );

        petal.scale.set(
            1,
            0.7,
            1
        );

        flower.add(petal);

    }

    flower.position.set(x, 0, z);

    scene.add(flower);

    villageFlowers.push(flower);

    return flower;

}


/* =====================================
   24. 野花配置
===================================== */

function generateVillageFlowers() {

    const flowerMaterials = [

        villageNatureMaterials.flowerWhite,
        villageNatureMaterials.flowerPink,
        villageNatureMaterials.flowerYellow

    ];

    for (let i = 0; i < 55; i++) {

        const angle = Math.random() * Math.PI * 2;

        const distance = 22 + Math.random() * 25;

        const x = Math.cos(angle) * distance;

        const z = Math.sin(angle) * distance;

        if (z < -35) continue;

        if (Math.sqrt(x * x + z * z) < 18) continue;

        createVillageFlower(
            x,
            z,
            flowerMaterials[
                Math.floor(Math.random() * flowerMaterials.length)
            ]
        );

    }

}


/* =====================================
   25. 日式木製告示牌
===================================== */

const villageSigns = [];

function createVillageSign(x, z, rotation = 0) {

    const sign = new THREE.Group();

    sign.name = "village-sign";

    sign.userData = {

        type: "sign",

        title: "和旬村落指示牌",

        description: "歡迎來到和旬日式村落。"

    };


    // 木柱

    const post = new THREE.Mesh(
        new THREE.BoxGeometry(
            0.18,
            2.4,
            0.18
        ),
        villageNatureMaterials.trunkDark
    );

    post.position.y = 1.2;

    sign.add(post);


    // 告示牌主體

    const board = new THREE.Mesh(
        new THREE.BoxGeometry(
            2.2,
            1.1,
            0.18
        ),
        villageNatureMaterials.signWood
    );

    board.position.y = 2.1;

    sign.add(board);


    // 告示牌文字 Canvas

    const canvas = document.createElement("canvas");

    canvas.width = 512;

    canvas.height = 256;

    const context = canvas.getContext("2d");

    context.fillStyle = "#60432e";

    context.fillRect(0, 0, 512, 256);

    context.strokeStyle = "#d6b77a";

    context.lineWidth = 12;

    context.strokeRect(12, 12, 488, 232);

    context.fillStyle = "#f5e6c7";

    context.font = "bold 82px serif";

    context.textAlign = "center";

    context.textBaseline = "middle";

    context.fillText("和旬村落", 256, 128);


    const texture = new THREE.CanvasTexture(canvas);

    texture.colorSpace = THREE.SRGBColorSpace;


    const textPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(
            2.05,
            1.02
        ),
        new THREE.MeshBasicMaterial({
            map: texture
        })
    );

    textPlane.position.set(
        0,
        2.1,
        0.101
    );

    sign.add(textPlane);


    sign.position.set(x, 0, z);

    sign.rotation.y = rotation;


    sign.traverse(object => {

        if (object.isMesh) {

            object.castShadow = true;

            object.receiveShadow = true;

        }

    });


    scene.add(sign);

    villageSigns.push(sign);

    return sign;

}


/* =====================================
   26. 告示牌配置
===================================== */

function generateVillageSigns() {

    // 村落入口
    createVillageSign(
        0,
        43,
        0
    );

    // 村落東側
    createVillageSign(
        36,
        18,
        -Math.PI / 2
    );

    // 村落西側
    createVillageSign(
        -36,
        18,
        Math.PI / 2
    );

}


/* =====================================
   27. 執行村落自然景觀
===================================== */

function generateVillageNature() {

    generateVillageTrees();

    generateVillagePineTrees();

    generateVillageBushes();

    generateVillageGrass();

    generateVillageFlowers();

    generateVillageSigns();

    console.log("和旬村落自然景觀生成完成");

}


/* =====================================
   28. 執行景觀生成
===================================== */

generateVillageNature();


/* =====================================
   29. PART 3-B 完成統計
===================================== */

console.log("=================================");

console.log("和旬村落 PART 3-B 完成");

console.log("大型樹木：", villageTrees.length);

console.log("松樹：", villagePineTrees.length);

console.log("灌木：", villageBushes.length);

console.log("草叢：", villageGrass.length);

console.log("野花：", villageFlowers.length);

console.log("告示牌：", villageSigns.length);

console.log("=================================");


/* =====================================
   PART 3-B END
   PART 3 / 4 完成
   下一步：PART 4 / 4
===================================== */


/* =====================================
   和旬 LOW-POLY JAPANESE VILLAGE
   PART 3-C / 4
   日式村民 NPC 系統
===================================== */


/* =====================================
   1. NPC 材質
===================================== */

const npcMaterials = {
    skin: new THREE.MeshStandardMaterial({
        color: 0xf0c5a0,
        flatShading: true
    }),

    hair: new THREE.MeshStandardMaterial({
        color: 0x30251f,
        flatShading: true
    }),

    black: new THREE.MeshStandardMaterial({
        color: 0x292522,
        flatShading: true
    }),

    white: new THREE.MeshStandardMaterial({
        color: 0xf2e9d8,
        flatShading: true
    }),

    red: new THREE.MeshStandardMaterial({
        color: 0xa94d48,
        flatShading: true
    }),

    blue: new THREE.MeshStandardMaterial({
        color: 0x536f8b,
        flatShading: true
    }),

    green: new THREE.MeshStandardMaterial({
        color: 0x71845c,
        flatShading: true
    }),

    brown: new THREE.MeshStandardMaterial({
        color: 0x79543b,
        flatShading: true
    }),

    pink: new THREE.MeshStandardMaterial({
        color: 0xd991a9,
        flatShading: true
    }),

    yellow: new THREE.MeshStandardMaterial({
        color: 0xd5b46e,
        flatShading: true
    })
};



/* =====================================
   和旬 NPC 情緒系統
   PART 1：臉部材質與情緒設定
===================================== */

// 臉部表情材質
const npcFaceMaterials = {

    eye: new THREE.MeshStandardMaterial({
        color: 0x292522,
        flatShading: true
    }),

    mouth: new THREE.MeshStandardMaterial({
        color: 0x542e2b,
        flatShading: true
    }),

    blush: new THREE.MeshStandardMaterial({
        color: 0xf08c9d,
        transparent: true,
        opacity: 0.65,
        flatShading: true
    }),

    eyebrow: new THREE.MeshStandardMaterial({
        color: 0x30251f,
        flatShading: true
    })

};


// 情緒類型
const NPC_EMOTIONS = {

    happy: {
        name: "開心",
        emoji: "😊",
        duration: 5
    },

    surprised: {
        name: "驚訝",
        emoji: "😮",
        duration: 3
    },

    sad: {
        name: "難過",
        emoji: "😢",
        duration: 4
    },

    angry: {
        name: "生氣",
        emoji: "😠",
        duration: 3
    },

    sleepy: {
        name: "疲倦",
        emoji: "😴",
        duration: 6
    },

    shy: {
        name: "害羞",
        emoji: "☺️",
        duration: 4
    }

};


// 可隨機切換的情緒
const NPC_EMOTION_TYPES = [
    "happy",
    "surprised",
    "sad",
    "angry",
    "sleepy",
    "shy"
];

console.log("和旬 NPC 情緒材質載入完成");


/* =====================================
   2. NPC 資料
===================================== */

const npcData = [
    ["春子", "女性", "年輕村民", "粉色浴衣"],
    ["健太", "男性", "年輕村民", "藍色和服"],
    ["美代", "女性", "村落長者", "米白色和服"],
    ["隆", "男性", "村落長者", "深色傳統服裝"],
    ["櫻", "女性", "年輕村民", "紅色浴衣"],
    ["太郎", "男性", "農夫", "綠色農夫服"],
    ["花子", "女性", "花店主人", "粉色和服"],
    ["信", "男性", "木匠", "棕色工作服"],
    ["千代", "女性", "村落長者", "紫紅色和服"],
    ["大輔", "男性", "年輕村民", "白色和服"],
    ["由美", "女性", "年輕村民", "黃色浴衣"],
    ["一郎", "男性", "村落長者", "深藍色和服"]
];

const npcClothing = [
    npcMaterials.pink,
    npcMaterials.blue,
    npcMaterials.white,
    npcMaterials.black,
    npcMaterials.red,
    npcMaterials.green,
    npcMaterials.pink,
    npcMaterials.brown,
    npcMaterials.red,
    npcMaterials.white,
    npcMaterials.yellow,
    npcMaterials.blue
];


const emotionInfo = {
    happy: {
        emoji: "😊",
        name: "開心",
        description: "今天心情很好，享受村落的悠閒生活。"
    },

    sad: {
        emoji: "🥺",
        name: "難過",
        description: "似乎有些心事，需要一點關心。"
    },

    angry: {
        emoji: "😠",
        name: "生氣",
        description: "現在心情不太好，暫時不想被打擾。"
    },

    shy: {
        emoji: "😳",
        name: "害羞",
        description: "遇到陌生人時，會有點不好意思。"
    },

    surprised: {
        emoji: "😲",
        name: "驚訝",
        description: "好像發現了什麼有趣的事情！"
    },

    sleepy: {
        emoji: "😴",
        name: "想睡覺",
        description: "有點疲倦，想找個地方休息。"
    },

    neutral: {
        emoji: "😐",
        name: "平靜",
        description: "正在享受平凡而安穩的一天。"
    }
};

/* =====================================
   3. NPC 管理
===================================== */

const villageNPCs = [];

const NPC_COUNT = 12;


/* =====================================
   4. 建立 Low-Poly 村民
===================================== */


/* =====================================
   NPC PART 2
   Cute 村民模型與臉部表情
===================================== */

function createVillager(id) {

    const npc = new THREE.Group();

    npc.name = `village-npc-${id}`;

    const info = npcData[id];

   npc.userData = {
    type: "villager",
    title: info[0],
    description:
        `${info[0]}，${info[1]}，${info[2]}。服裝：${info[3]}。是和旬村落的一位居民。`,

    clickable: true,

    emotion: "neutral"
};

    const clothing = npcClothing[id];

    const skin = npcMaterials.skin;

    const hair = npcMaterials.hair;

    // =================================
    // 身體
    // =================================

    const body = new THREE.Mesh(
        new THREE.CylinderGeometry(
            0.38, 0.48, 1.4, 6
        ),
        clothing
    );

    body.position.y = 1.25;

    npc.add(body);

    // 腰帶
    const belt = new THREE.Mesh(
        new THREE.CylinderGeometry(
            0.39, 0.39, 0.16, 6
        ),
        npcMaterials.yellow
    );

    belt.position.y = 1.05;

    npc.add(belt);

    // =================================
    // 頭部
    // =================================

    const head = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.38, 1),
        skin
    );

    head.position.y = 2.15;

    npc.add(head);

    // 頭髮
    const hairCap = new THREE.Mesh(
        new THREE.SphereGeometry(0.4, 6, 5),
        hair
    );

    hairCap.position.y = 2.35;

    hairCap.scale.set(1, 0.65, 1);

    npc.add(hairCap);

    // =================================
    // 臉部零件
    // =================================

    const eyes = [];

    const eyebrows = [];

    const cheeks = [];

    for (const side of [-1, 1]) {

        // 眼睛
        const eye = new THREE.Mesh(
            new THREE.SphereGeometry(
                0.055, 6, 5
            ),
            npcFaceMaterials.eye
        );

        eye.position.set(
            side * 0.13,
            2.18,
            0.345
        );

        eye.scale.set(1, 1, 0.5);

        npc.add(eye);

        eyes.push(eye);

        // 眉毛
        const eyebrow = new THREE.Mesh(
            new THREE.BoxGeometry(
                0.13, 0.035, 0.04
            ),
            npcFaceMaterials.eyebrow
        );

        eyebrow.position.set(
            side * 0.13,
            2.29,
            0.34
        );

        npc.add(eyebrow);

        eyebrows.push(eyebrow);

        // 腮紅
        const cheek = new THREE.Mesh(
            new THREE.SphereGeometry(
                0.075, 6, 5
            ),
            npcFaceMaterials.blush
        );

        cheek.position.set(
            side * 0.23,
            2.06,
            0.32
        );

        cheek.scale.set(1, 0.65, 0.35);

        cheek.visible = false;

        npc.add(cheek);

        cheeks.push(cheek);

    }

    // 嘴巴
    const mouth = new THREE.Mesh(
        new THREE.SphereGeometry(
            0.065, 8, 6
        ),
        npcFaceMaterials.mouth
    );

    mouth.position.set(
        0, 2.03, 0.37
    );

    mouth.scale.set(0.7, 0.35, 0.4);

    npc.add(mouth);

    // =================================
    // 手臂
    // =================================

    const arms = [];

    for (const side of [-1, 1]) {

        const pivot = new THREE.Group();

        pivot.position.set(
            side * 0.43,
            1.65,
            0
        );

        const arm = new THREE.Mesh(
            new THREE.BoxGeometry(
                0.22, 0.85, 0.24
            ),
            clothing
        );

        arm.position.y = -0.35;

        pivot.add(arm);

        const hand = new THREE.Mesh(
            new THREE.SphereGeometry(
                0.12, 5, 4
            ),
            skin
        );

        hand.position.y = -0.78;

        pivot.add(hand);

        npc.add(pivot);

        arms.push(pivot);

    }

    // =================================
    // 腿部
    // =================================

    const legs = [];

    for (const side of [-1, 1]) {

        const pivot = new THREE.Group();

        pivot.position.set(
            side * 0.19,
            0.75,
            0
        );

        const leg = new THREE.Mesh(
            new THREE.BoxGeometry(
                0.22, 0.75, 0.25
            ),
            npcMaterials.black
        );

        leg.position.y = -0.35;

        pivot.add(leg);

        npc.add(pivot);

        legs.push(pivot);

        const shoe = new THREE.Mesh(
            new THREE.BoxGeometry(
                0.3, 0.13, 0.42
            ),
            npcMaterials.brown
        );

        shoe.position.set(
            side * 0.19,
            0.09,
            0.07
        );

        npc.add(shoe);

    }

    // =================================
    // 陰影
    // =================================

    npc.traverse(object => {

        if (object.isMesh) {

            object.castShadow = true;

            object.receiveShadow = true;

        }

    });

    // =================================
    // 動畫資料
    // =================================

    npc.userData.animation = {

        arms,

        legs,

        phase: Math.random() * Math.PI * 2,

        speed: 1.5 + Math.random(),

        walkTime: 0

    };

    // =================================
    // 情緒資料
    // =================================

    npc.userData.face = {

        eyes,

        eyebrows,

        cheeks,

        mouth

    };

    npc.userData.emotion = {

        current: "happy",

        timer: 3 + Math.random() * 5,

        blinkTimer: 2 + Math.random() * 4,

        blinkDuration: 0,

        transition: 0

    };

    // =================================
    // 移動資料
    // =================================

    npc.userData.movement = {

        target: new THREE.Vector3(),

        radius: 0,

        walking: false,

        wait: Math.random() * 3

    };

    return npc;

}





/* =====================================
   NPC PART 3
   情緒切換與臉部動畫
===================================== */

// 切換村民情緒
function setNPCEmotion(npc, emotionName) {

    if (!NPC_EMOTIONS[emotionName]) return;

    const emotion = npc.userData.emotion;

    emotion.current = emotionName;

    emotion.timer =
        NPC_EMOTIONS[emotionName].duration +
        Math.random() * 4;

    emotion.transition = 0;

}


// 隨機選擇情緒
function randomNPCEmotion(npc) {

    const current =
        npc.userData.emotion.current;

    let choices = NPC_EMOTION_TYPES.filter(
        name => name !== current
    );

    const nextEmotion = choices[
        Math.floor(Math.random() * choices.length)
    ];

    setNPCEmotion(npc, nextEmotion);

}


// 更新人物臉部
function updateNPCFace(npc, deltaTime) {

    const face = npc.userData.face;

    const emotion = npc.userData.emotion;

    emotion.timer -= deltaTime;

    emotion.blinkTimer -= deltaTime;

    emotion.transition = Math.min(
        1,
        emotion.transition + deltaTime * 3
    );

    // 情緒計時結束，自動換情緒
    if (emotion.timer <= 0) {

        randomNPCEmotion(npc);

    }

    // =================================
    // 隨機眨眼
    // =================================

    if (emotion.blinkTimer <= 0) {

        emotion.blinkDuration = 0.16;

        emotion.blinkTimer =
            2 + Math.random() * 4;

    }

    if (emotion.blinkDuration > 0) {

        emotion.blinkDuration -= deltaTime;

    }

    const blinking =
        emotion.blinkDuration > 0;

    // =================================
    // 表情預設
    // =================================

    let eyeScale = 1;

    let mouthX = 0.7;

    let mouthY = 0.35;

    let mouthRotation = 0;

    let eyebrowLeft = 0;

    let eyebrowRight = 0;

    let eyebrowHeight = 2.29;

    let showBlush = false;

    // =================================
    // 不同情緒
    // =================================

    switch (emotion.current) {

        case "happy":

            eyeScale = 0.55;

            mouthX = 0.9;

            mouthY = 0.55;

            eyebrowHeight = 2.30;

            break;

        case "surprised":

            eyeScale = 1.5;

            mouthX = 0.55;

            mouthY = 1.3;

            eyebrowLeft = -0.12;

            eyebrowRight = 0.12;

            break;

        case "sad":

            eyeScale = 0.85;

            mouthX = 0.8;

            mouthY = 0.35;

            mouthRotation = Math.PI;

            eyebrowLeft = -0.25;

            eyebrowRight = 0.25;

            break;

        case "angry":

            eyeScale = 0.8;

            mouthX = 0.9;

            mouthY = 0.22;

            eyebrowLeft = 0.3;

            eyebrowRight = -0.3;

            break;

        case "sleepy":

            eyeScale = 0.3;

            mouthX = 0.55;

            mouthY = 0.9;

            break;

        case "shy":

            eyeScale = 0.65;

            mouthX = 0.75;

            mouthY = 0.3;

            showBlush = true;

            eyebrowHeight = 2.27;

            break;

    }

    // =================================
    // 更新眼睛
    // =================================

    face.eyes.forEach(eye => {

        eye.scale.y = blinking
            ? 0.05
            : eyeScale;

    });

    // =================================
    // 更新眉毛
    // =================================

    face.eyebrows[0].rotation.z =
        eyebrowLeft;

    face.eyebrows[1].rotation.z =
        eyebrowRight;

    face.eyebrows.forEach(eyebrow => {

        eyebrow.position.y = eyebrowHeight;

    });

    // =================================
    // 更新嘴巴
    // =================================

    face.mouth.scale.set(
        mouthX,
        mouthY,
        0.4
    );

    face.mouth.rotation.z = mouthRotation;

    // =================================
    // 更新腮紅
    // =================================

    face.cheeks.forEach(cheek => {

        cheek.visible = showBlush;

    });

}


/* =====================================
   5. NPC 位置檢查
===================================== */

function isNPCPositionValid(x, z) {

    // 避免中央餐廳

    if (
        Math.sqrt(x * x + z * z) < 18
    ) {
        return false;
    }

    // 避免河流

    if (z < -25) {
        return false;
    }

    // 避免太靠近村落邊界

    if (
        Math.abs(x) > 44 ||
        Math.abs(z) > 43
    ) {
        return false;
    }

    return true;

}


/* =====================================
   6. NPC 初始位置
===================================== */

function generateNPCPositions() {

    const positions = [];

    let attempts = 0;

    while (
        positions.length < NPC_COUNT &&
        attempts < 1000
    ) {

        attempts++;

        const angle = Math.random() * Math.PI * 2;

        const distance = 23 + Math.random() * 18;

        const x = Math.cos(angle) * distance;

        const z = Math.sin(angle) * distance;

        if (!isNPCPositionValid(x, z)) {
            continue;
        }

        // 避免 NPC 太靠近彼此

        const tooClose = positions.some(position => {

            return Math.hypot(
                position.x - x,
                position.z - z
            ) < 5;

        });

        if (tooClose) continue;

        positions.push({ x, z });

    }

    return positions;

}


/* =====================================
   7. 建立所有村民
===================================== */

function generateVillageNPCs() {

    const positions = generateNPCPositions();

    positions.forEach((position, index) => {

        const npc = createVillager(index);

        npc.position.set(
            position.x,
            0,
            position.z
        );

        npc.scale.setScalar(
            0.85 + Math.random() * 0.2
        );

        npc.userData.movement.radius = 5 + Math.random() * 7;

        npc.userData.movement.home =
            new THREE.Vector3(position.x, 0, position.z);

        scene.add(npc);

        villageNPCs.push(npc);

    });

    console.log(
        "和旬村民生成完成：",
        villageNPCs.length
    );

}


/* =====================================
   8. 村民隨機漫步
===================================== */

function chooseNPCDestination(npc) {

    const movement = npc.userData.movement;

    const angle = Math.random() * Math.PI * 2;

    const distance = Math.random() * movement.radius;

    let x =
        movement.home.x + Math.cos(angle) * distance;

    let z =
        movement.home.z + Math.sin(angle) * distance;

    if (!isNPCPositionValid(x, z)) {

        x = movement.home.x;
        z = movement.home.z;

    }

    movement.target.set(x, 0, z);

    movement.walking = true;

}


/* =====================================
   9. NPC 動畫更新
===================================== */

function updateVillageNPCs(deltaTime) {

    villageNPCs.forEach(npc => {

        const animation =
            npc.userData.animation;

        const movement =
            npc.userData.movement;

        // =================================
        // 更新情緒與表情
        // =================================

        updateNPCFace(npc, deltaTime);

        // =================================
        // 更新動畫時間
        // =================================

        animation.phase +=
            deltaTime * animation.speed;

        // =================================
        // 閒置狀態
        // =================================

        if (!movement.walking) {

            movement.wait -= deltaTime;

            animation.arms.forEach(
                (arm, index) => {

                    arm.rotation.x =
                        Math.sin(
                            animation.phase * 0.5 + index
                        ) * 0.04;

                }
            );

            if (movement.wait <= 0) {

                chooseNPCDestination(npc);

            }

            return;

        }

        // =================================
        // 移動方向
        // =================================

        const dx =
            movement.target.x - npc.position.x;

        const dz =
            movement.target.z - npc.position.z;

        const distance = Math.hypot(dx, dz);

        // =================================
        // 抵達目的地
        // =================================

        if (distance < 0.3) {

            movement.walking = false;

            movement.wait =
                1 + Math.random() * 4;

            animation.legs.forEach(leg => {

                leg.rotation.x = 0;

            });

            return;

        }

        // =================================
        // 移動速度
        // =================================

        const moveSpeed = 1.1;

        const step = Math.min(
            moveSpeed * deltaTime,
            distance
        );

        npc.position.x +=
            dx / distance * step;

        npc.position.z +=
            dz / distance * step;

        // =================================
        // 朝向移動方向
        // =================================

        const targetRotation =
            Math.atan2(dx, dz);

        let rotationDiff =
            targetRotation - npc.rotation.y;

        rotationDiff = Math.atan2(
            Math.sin(rotationDiff),
            Math.cos(rotationDiff)
        );

        npc.rotation.y +=
            rotationDiff * Math.min(1, deltaTime * 5);

        // =================================
        // 行走動畫
        // =================================

        const swing =
            Math.sin(animation.phase) * 0.45;

        animation.legs[0].rotation.x =
            swing;

        animation.legs[1].rotation.x =
            -swing;

        animation.arms[0].rotation.x =
            -swing * 0.65;

        animation.arms[1].rotation.x =
            swing * 0.65;

    });

}





/* =====================================
   11. 執行村民生成
===================================== */

generateVillageNPCs();

console.log("=================================");

console.log("和旬 PART 3-C 村民系統完成");

console.log("村民數量：", villageNPCs.length);

console.log("=================================");



/* =====================================
   和旬 LOW-POLY JAPANESE VILLAGE
   PART 4 / 4
   第一段：建築互動與資訊面板
===================================== */


/* =====================================
   30. 滑鼠射線偵測
===================================== */

const villageRaycaster = new THREE.Raycaster();

const villageMouse = new THREE.Vector2();

let selectedBuilding = null;


/* =====================================
   31. 建築資訊面板
===================================== */

// 確保容器可以放置浮動面板

if (getComputedStyle(container).position === "static") {
    container.style.position = "relative";
}


// 建立資訊面板

const buildingInfoPanel = document.createElement("div");

buildingInfoPanel.id = "village-building-info";

buildingInfoPanel.style.cssText = `
    position: absolute;
    bottom: 20px;
    left: 20px;
    top: auto;
    width: 260px;
    max-width: calc(100% - 40px);
    padding: 20px;
    box-sizing: border-box;
    background: rgba(35, 42, 34, 0.94);
    color: #f5ead9;
    border: 1px solid rgba(230, 207, 156, 0.6);
    border-radius: 12px;
    font-family: serif;
    z-index: 10;
    display: none;
    pointer-events: auto;
    box-shadow: 0 8px 25px rgba(0,0,0,0.25);
`;

container.appendChild(buildingInfoPanel);


// 關閉按鈕

function closeBuildingInfo() {

    buildingInfoPanel.style.display = "none";

    selectedBuilding = null;

}


// 顯示建築資訊

function showBuildingInfo(building) {

    if (!building || !building.userData) {
        return;
    }

    selectedBuilding = building;

    const data = building.userData;

    // 判斷是否為村民
    const isVillager = data.type === "villager";

    // 取得村民情緒
    const emotionKey = data.emotion || "neutral";

    const emotion = emotionInfo[emotionKey]
        || emotionInfo.neutral;

    // 村民情緒介紹
    const emotionHTML = isVillager ? `
        <div style="
            margin-top:18px;
            padding:14px;
            background:rgba(230,207,156,0.12);
            border:1px solid rgba(230,207,156,0.3);
            border-radius:10px;
        ">

            <div style="
                font-size:12px;
                color:#c9ad7a;
                letter-spacing:2px;
                margin-bottom:10px;
            ">
                CURRENT EMOTION
            </div>

            <div style="
                display:flex;
                align-items:center;
                gap:12px;
            ">

                <div style="font-size:34px;">
                    ${emotion.emoji}
                </div>

                <div>
                    <div style="
                        color:#f2d6a2;
                        font-size:18px;
                        font-weight:bold;
                    ">
                        ${emotion.name}
                    </div>

                    <div style="
                        color:#e5dfd2;
                        font-size:12px;
                        margin-top:5px;
                        line-height:1.6;
                    ">
                        ${emotion.description}
                    </div>
                </div>

            </div>
        </div>
    ` : "";

    buildingInfoPanel.innerHTML = `
        <div style="
            display:flex;
            justify-content:space-between;
            align-items:center;
            margin-bottom:14px;
        ">

            <span style="
                color:#e6cf9c;
                font-size:12px;
                letter-spacing:2px;
            ">
                WASHUN VILLAGE
            </span>

            <button id="village-info-close"
                style="
                    border:none;
                    background:transparent;
                    color:#f5ead9;
                    font-size:23px;
                    cursor:pointer;
                ">×</button>

        </div>

        <h3 style="
            margin:0 0 12px;
            font-size:22px;
            color:#f2d6a2;
        ">
            ${data.title || "村落居民"}
        </h3>

        <p style="
            margin:0;
            font-size:14px;
            line-height:1.8;
            color:#e5dfd2;
        ">
            ${data.description || "和旬村落中的居民。"}
        </p>

        ${emotionHTML}

        <div style="
            margin-top:16px;
            padding-top:12px;
            border-top:1px solid rgba(255,255,255,0.2);
            font-size:11px;
            letter-spacing:1px;
            color:#c9ad7a;
        ">
            JAPANESE VILLAGE EXPERIENCE
        </div>
    `;

    buildingInfoPanel.style.display = "block";

    const closeButton = document.querySelector(
        "#village-info-close"
    );

    closeButton.addEventListener(
        "click",
        closeBuildingInfo
    );

}




/* =====================================
   32. 找出被點擊的建築
===================================== */


function findClickableBuilding(object) {

    let current = object;

    while (current && current !== scene) {

        if (
            current.userData &&
            (
                current.userData.isMainRestaurant ||
                current.userData.type === "house" ||
                current.userData.type === "restaurant" ||
                current.userData.type === "villager"
            )
        ) {

            return current;

        }

        current = current.parent;

    }

    return null;

}

/* =====================================
   33. 滑鼠點擊事件
===================================== */

function handleVillageClick(event) {

    const rect = renderer.domElement.getBoundingClientRect();

    villageMouse.x =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

    villageMouse.y =
        -((event.clientY - rect.top) / rect.height) * 2 + 1;


    villageRaycaster.setFromCamera(
        villageMouse,
        camera
    );


    const intersects = villageRaycaster.intersectObjects(
        scene.children,
        true
    );


    if (intersects.length === 0) {

        closeBuildingInfo();

        return;

    }


    let clickedBuilding = null;

    for (const hit of intersects) {

        clickedBuilding = findClickableBuilding(
            hit.object
        );

        if (clickedBuilding) {
            break;
        }

    }

if (clickedBuilding) {

    if (clickedBuilding.userData.type === "villager") {

        interactWithVillager(clickedBuilding);

    } else {

        closeNPCDialogue();

        showBuildingInfo(clickedBuilding);

    }

} else {

    closeNPCDialogue();

    closeBuildingInfo();

}

}


renderer.domElement.addEventListener(
    "click",
    handleVillageClick
);


/* =====================================
   34. 建築滑鼠游標提示
===================================== */

function handleVillageHover(event) {

    const rect = renderer.domElement.getBoundingClientRect();

    villageMouse.x =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

    villageMouse.y =
        -((event.clientY - rect.top) / rect.height) * 2 + 1;


    villageRaycaster.setFromCamera(
        villageMouse,
        camera
    );


    const intersects = villageRaycaster.intersectObjects(
        scene.children,
        true
    );


    let found = false;

    for (const hit of intersects) {

        if (findClickableBuilding(hit.object)) {

            found = true;

            break;

        }

    }


    renderer.domElement.style.cursor =
        found ? "pointer" : "grab";

}


renderer.domElement.addEventListener(
    "pointermove",
    handleVillageHover
);


/* =====================================
   PART 4 第一段完成
===================================== */

/* =====================================
   和旬 LOW-POLY JAPANESE VILLAGE
   PART 4 / 4
   第二段：日夜切換、鏡頭、動畫
===================================== */


/* =====================================
   35. 日夜系統
===================================== */

let isNightMode = false;


// 日間設定

function setDayMode() {

    isNightMode = false;

    scene.background.set(0xc8d9cb);

    scene.fog.color.set(0xc8d9cb);

    dayNightLights.ambient.intensity = 1.4;

    dayNightLights.hemisphere.intensity = 1.2;

    dayNightLights.sun.intensity = 2.5;

    dayNightLights.sun.color.set(0xffedce);

    dayNightLights.sun.position.set(
        25,
        40,
        20
    );

    renderer.toneMappingExposure = 1.15;

    dayNightButton.textContent = "☀ 日間模式";

}


// 夜間設定

function setNightMode() {

    isNightMode = true;

    scene.background.set(0x182332);

    scene.fog.color.set(0x182332);

    dayNightLights.ambient.intensity = 0.35;

    dayNightLights.hemisphere.intensity = 0.4;

    dayNightLights.sun.intensity = 0.25;

    dayNightLights.sun.color.set(0x8299c9);

    dayNightLights.sun.position.set(
        -20,
        15,
        -15
    );

    renderer.toneMappingExposure = 0.8;

    dayNightButton.textContent = "🌙 夜間模式";

}


// 切換日夜

function toggleDayNight() {

    if (isNightMode) {

        setDayMode();

    } else {

        setNightMode();

    }

}


/* =====================================
   36. 建立場景控制按鈕
===================================== */

const villageControlsPanel = document.createElement("div");

villageControlsPanel.id = "village-controls";

villageControlsPanel.style.cssText = `
    position:absolute;
    right:20px;
    top:20px;
    z-index:12;
    display:flex;
    flex-direction:column;
    gap:10px;
`;


function createVillageButton(text, callback) {

    const button = document.createElement("button");

    button.textContent = text;

    button.style.cssText = `
        padding:11px 17px;
        border:1px solid rgba(230,207,156,0.7);
        border-radius:8px;
        background:rgba(42,48,39,0.92);
        color:#f5ead9;
        font-family:serif;
        font-size:14px;
        cursor:pointer;
        transition:background 0.2s;
    `;

    button.addEventListener(
        "mouseenter",
        () => {
            button.style.background = "#796247";
        }
    );

    button.addEventListener(
        "mouseleave",
        () => {
            button.style.background = "rgba(42,48,39,0.92)";
        }
    );

    button.addEventListener(
        "click",
        callback
    );

    return button;

}


// 日夜切換按鈕

const dayNightButton = createVillageButton(
    "☀ 日間模式",
    toggleDayNight
);

villageControlsPanel.appendChild(dayNightButton);


// 返回村落中心

const resetCameraButton = createVillageButton(
    "⌂ 返回村落中心",
    resetVillageCamera
);

villageControlsPanel.appendChild(resetCameraButton);


container.appendChild(villageControlsPanel);


/* =====================================
   37. 鏡頭重設
===================================== */

function resetVillageCamera() {

    camera.position.set(
        35,
        32,
        38
    );

    controls.target.set(
        0,
        0,
        0
    );

    controls.update();

    closeBuildingInfo();

}


/* =====================================
   38. OrbitControls 最終設定
===================================== */

controls.enableDamping = true;

controls.dampingFactor = 0.05;

controls.rotateSpeed = 0.7;

controls.zoomSpeed = 0.8;

controls.panSpeed = 0.7;

controls.minDistance = 12;

controls.maxDistance = 85;

controls.maxPolarAngle = Math.PI / 2.05;


/* =====================================
   39. 瀏覽器視窗自適應
===================================== */

function resizeVillage() {

    const width = container.clientWidth;

    const height = container.clientHeight;

    if (width <= 0 || height <= 0) {
        return;
    }


    camera.aspect = width / height;

    camera.updateProjectionMatrix();


    renderer.setSize(
        width,
        height
    );


    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

}


window.addEventListener(
    "resize",
    resizeVillage
);


// 初次調整尺寸

resizeVillage();

// NPC 動畫時間控制
const villageClock = new THREE.Clock();

/* =====================================
   40. 場景動畫循環
===================================== */

let villageAnimationStarted = false;

function animateVillage() {

    if (!villageAnimationStarted) {
        return;
    }

    requestAnimationFrame(animateVillage);

    // 計算每一幀經過的時間
    const deltaTime = Math.min(
        villageClock.getDelta(),
        0.05
    );

    // 更新鏡頭
    controls.update();

    // ★ 更新村民移動及行走動畫
    updateVillageNPCs(deltaTime);

    // 櫻花樹輕微擺動
    const time = performance.now() * 0.0005;

    sakuraTrees.forEach((tree, index) => {

        tree.rotation.z =
            Math.sin(time + index) * 0.012;

    });

    // 渲染
    renderer.render(scene, camera);
}

/* =====================================
   41. 啟動場景
===================================== */

function startVillage() {

    if (villageAnimationStarted) {
        return;
    }

    villageAnimationStarted = true;

    animateVillage();

    console.log("=================================");

    console.log("和旬 LOW-POLY JAPANESE VILLAGE");

    console.log("PART 1：地形與道路完成");

    console.log("PART 2：日式町屋完成");

    console.log("PART 3：櫻花庭園與村落景觀完成");

    console.log("PART 4：互動與動畫完成");

    console.log("3D 村落啟動成功");

    console.log("=================================");

}


// 啟動

startVillage();


/* =====================================
   GARDEN.JS ALL PARTS COMPLETED
===================================== */

/* =====================================
   和旬村民互動系統 PART 1
   NPC 對話資料
===================================== */

const npcDialogues = {

    "春子": {
        personality: "活潑、親切",
        greeting: [
            "你好呀！今天的天氣真好呢！",
            "歡迎來到和旬村落！",
            "今天也要保持好心情喔！"
        ],
        topics: [
            "我最喜歡村落裡的櫻花樹了。",
            "春天的時候，這裡真的很漂亮！",
            "有空可以去庭園散散步喔！"
        ]
    },

    "健太": {
        personality: "開朗、熱情",
        greeting: [
            "喔！你好！",
            "今天要去哪裡逛逛？",
            "歡迎來到我們村子！"
        ],
        topics: [
            "我平常喜歡在村子裡散步。",
            "聽說附近有一條很漂亮的小河。",
            "有機會一起去看看吧！"
        ]
    },

    "美代": {
        personality: "溫柔、慈祥",
        greeting: [
            "呵呵，歡迎來到這裡。",
            "年輕人，今天過得好嗎？",
            "願你今天一切平安。"
        ],
        topics: [
            "這座村落已經有很長的歷史了。",
            "以前這裡有很多漂亮的櫻花。",
            "要好好珍惜身邊的人喔。"
        ]
    },

    "隆": {
        personality: "沉穩、內斂",
        greeting: [
            "嗯，你來了。",
            "你好，旅人。",
            "今天村子很安靜呢。"
        ],
        topics: [
            "這裡的建築都是傳統日式風格。",
            "夜晚的石燈籠非常漂亮。",
            "有時候安靜也是一種幸福。"
        ]
    },

    "櫻": {
        personality: "害羞、可愛",
        greeting: [
            "啊！你好！",
            "你也是來看櫻花的嗎？",
            "今、今天也請多多指教！"
        ],
        topics: [
            "我最喜歡粉紅色的櫻花了。",
            "花瓣飄落的時候真的很浪漫。",
            "希望每天都能看到這樣的風景。"
        ]
    },

    "太郎": {
        personality: "勤奮、爽朗",
        greeting: [
            "你好！我剛忙完農田！",
            "今天收成應該不錯！",
            "來看看我們村子的農田吧！"
        ],
        topics: [
            "種田雖然辛苦，但很有成就感。",
            "新鮮蔬菜最好吃了！",
            "每天都要記得好好吃飯喔！"
        ]
    },

    "花子": {
        personality: "溫柔、浪漫",
        greeting: [
            "歡迎來到花店！",
            "今天想看看什麼花呢？",
            "花朵會讓心情變好喔！"
        ],
        topics: [
            "我最喜歡粉色的花朵。",
            "每一朵花都有自己的故事。",
            "希望你今天也能遇到美好的事情。"
        ]
    },

    "信": {
        personality: "認真、可靠",
        greeting: [
            "你好，我正在整理木材。",
            "有什麼需要幫忙的嗎？",
            "歡迎來到村落！"
        ],
        topics: [
            "木造建築需要細心維護。",
            "好的木材可以使用很多年。",
            "這座村子的房屋都是我的驕傲。"
        ]
    },

    "千代": {
        personality: "慈祥、溫暖",
        greeting: [
            "呵呵，今天也很有精神呢。",
            "歡迎來到這個小村落。",
            "願你今天有個美好的回憶。"
        ],
        topics: [
            "村子裡的人都像家人一樣。",
            "互相關心是很重要的事情。",
            "有空常常來找我聊天喔。"
        ]
    },

    "大輔": {
        personality: "陽光、友善",
        greeting: [
            "嗨！你好！",
            "今天要不要一起散步？",
            "這裡的風景很棒吧！"
        ],
        topics: [
            "我喜歡到村落外圍探險。",
            "遠處的松樹看起來很漂亮。",
            "希望以後能去更多地方旅行。"
        ]
    },

    "由美": {
        personality: "活潑、愛笑",
        greeting: [
            "你好呀！",
            "今天有什麼開心的事情嗎？",
            "看到你我也很開心！"
        ],
        topics: [
            "我最喜歡黃色的花朵。",
            "每天保持微笑很重要喔！",
            "希望我們可以成為朋友！"
        ]
    },

    "一郎": {
        personality: "成熟、穩重",
        greeting: [
            "你好，歡迎。",
            "年輕人，慢慢欣賞這座村落吧。",
            "這裡有很多值得探索的地方。"
        ],
        topics: [
            "村落的每個角落都有自己的故事。",
            "傳統文化值得我們好好保存。",
            "希望你能喜歡這個地方。"
        ]
    }

};

console.log("村民對話資料載入完成");


/* =====================================
   村民互動管理
===================================== */

let activeVillageNPC = null;

let npcDialogueIndex = 0;

let npcGreetingIndex = 0;


/* =====================================
   NPC 面向玩家
===================================== */

function npcFacePlayer(npc) {

    if (!camera) return;

    const dx = camera.position.x - npc.position.x;

    const dz = camera.position.z - npc.position.z;

    npc.rotation.y = Math.atan2(dx, dz);

}


/* =====================================
   NPC 打招呼動畫
===================================== */

function npcWave(npc) {

    if (!npc || !npc.userData.animation) return;

    const arms = npc.userData.animation.arms;

    if (!arms || arms.length < 2) return;

    // 右手舉起
    arms[1].rotation.z = -1.1;

    arms[1].rotation.x = -0.3;

    npc.userData.animation.waving = true;

    npc.userData.animation.waveTime = 0;

}


/* =====================================
   NPC 對話內容
===================================== */

function getNPCDialogue(npc, isGreeting = false) {

    const name = npc.userData.title;

    const data = npcDialogues[name];

    if (!data) {

        return "你好！歡迎來到和旬村落。";

    }

    const list = isGreeting
        ? data.greeting
        : data.topics;

    if (isGreeting) {

        const index = npcGreetingIndex % list.length;

        npcGreetingIndex++;

        return list[index];

    }

    const index = npcDialogueIndex % list.length;

    npcDialogueIndex++;

    return list[index];

}


/* =====================================
   開始村民互動
===================================== */

function interactWithVillager(npc) {

    if (!npc || npc.userData.type !== "villager") return;

    activeVillageNPC = npc;

    npcDialogueIndex = 0;

    npcFacePlayer(npc);

    npcWave(npc);

   showNPCDialogue(npc, false);

document.getElementById(
    "npc-dialogue-text"
).textContent = getNPCGreeting(npc);

recordNPCConversation(npc);

}


/* =====================================
   下一句對話
===================================== */

function nextNPCDialogue() {

    if (!activeVillageNPC) return;

    const event = checkNPCSpecialEvent(
        activeVillageNPC
    );

    if (event) {

        document.getElementById(
            "npc-dialogue-name"
        ).textContent = "🌸 " + event.title;

        document.getElementById(
            "npc-dialogue-personality"
        ).textContent = "✨ 解鎖村民專屬事件";

        document.getElementById(
            "npc-dialogue-text"
        ).textContent = event.dialogue;

        return;

    }

    showNPCDialogue(activeVillageNPC, false);

    recordNPCConversation(activeVillageNPC);

}


/* =====================================
   結束對話
===================================== */

function closeNPCDialogue() {

    const panel = document.getElementById(
        "village-npc-dialogue"
    );

    if (panel) {

        panel.style.display = "none";

    }

    activeVillageNPC = null;

}

/* =====================================
   村民對話 UI
===================================== */

const npcDialoguePanel = document.createElement("div");

npcDialoguePanel.id = "village-npc-dialogue";

npcDialoguePanel.style.cssText = `
    position:absolute;
    left:50%;
    bottom:25px;
    transform:translateX(-50%);
    width:500px;
    max-width:calc(100% - 30px);
    padding:22px;
    box-sizing:border-box;
    background:rgba(39,48,40,0.96);
    border:2px solid #dfc69b;
    border-radius:18px;
    color:#f5ead9;
    font-family:serif;
    z-index:30;
    display:none;
    box-shadow:0 8px 30px rgba(0,0,0,0.35);
`;

npcDialoguePanel.innerHTML = `
    <div id="npc-dialogue-name"
        style="
            color:#f2d6a2;
            font-size:21px;
            font-weight:bold;
            margin-bottom:8px;
        ">
    </div>

    <div id="npc-dialogue-personality"
        style="
            color:#c9ad7a;
            font-size:12px;
            margin-bottom:12px;
        ">
    </div>

    <div id="npc-dialogue-text"
        style="
            font-size:16px;
            line-height:1.9;
            min-height:55px;
        ">
    </div>

    <div style="
        display:flex;
        justify-content:flex-end;
        gap:10px;
        margin-top:18px;
    ">

        <button id="npc-dialogue-next"
            style="
                padding:10px 18px;
                background:#796247;
                color:white;
                border:0;
                border-radius:8px;
                cursor:pointer;
            ">
            下一句 ▶
        </button>

        <button id="npc-dialogue-close"
            style="
                padding:10px 18px;
                background:#41483e;
                color:white;
                border:1px solid #b9a47e;
                border-radius:8px;
                cursor:pointer;
            ">
            結束對話
        </button>

    </div>
`;

container.appendChild(npcDialoguePanel);


/* =====================================
   顯示對話
===================================== */

function showNPCDialogue(npc, isGreeting = false) {

    const name = npc.userData.title;

    const data = npcDialogues[name];

    const emotion = npc.userData.emotion || "開心";

    document.getElementById(
        "npc-dialogue-name"
    ).textContent = "🌸 " + name;

    document.getElementById(
        "npc-dialogue-personality"
    ).textContent =
        (data ? data.personality : "友善") +
        " ｜ 目前情緒：" + emotion;

    document.getElementById(
        "npc-dialogue-text"
    ).textContent = getNPCDialogue(npc, isGreeting);

    npcDialoguePanel.style.display = "block";
    updateNPCAffectionUI(npc);

}


/* =====================================
   對話按鈕事件
===================================== */

document.getElementById(
    "npc-dialogue-next"
).addEventListener(
    "click",
    nextNPCDialogue
);

document.getElementById(
    "npc-dialogue-close"
).addEventListener(
    "click",
    closeNPCDialogue
);


/* =====================================
   和旬村民好感度系統
   PART 2-A
===================================== */

const npcRelationshipData = {};

function initializeNPCRelationships() {

    villageNPCs.forEach(npc => {

        const name = npc.userData.title;

        if (!npcRelationshipData[name]) {

            npcRelationshipData[name] = {

                affection: 0,

                conversations: 0,

                gifts: 0,

                lastDialogue: "",

                unlockedEvents: [],

                relationship: "陌生人"

            };

        }

    });

    console.log("村民好感度資料初始化完成");

}

initializeNPCRelationships();


/* =====================================
   好感度階段
===================================== */

function getNPCRelationship(affection) {

    if (affection >= 100) return "摯友";

    if (affection >= 60) return "好友";

    if (affection >= 30) return "熟人";

    if (affection >= 10) return "認識";

    return "陌生人";

}


/* =====================================
   增加好感度
===================================== */

function addNPCAffection(npc, amount = 3) {

    if (!npc) return;

    const name = npc.userData.title;

    const data = npcRelationshipData[name];

    if (!data) return;

    const oldRelationship = data.relationship;

    data.affection = Math.min(
        100,
        data.affection + amount
    );

    data.relationship = getNPCRelationship(
        data.affection
    );

    if (data.relationship !== oldRelationship) {

        showNPCRelationshipMessage(
            name,
            data.relationship
        );

    }

}


/* =====================================
   好感度提示
===================================== */

function showNPCRelationshipMessage(name, relationship) {

    console.log(
        `${name} 與你的關係提升為：${relationship}`
    );

}

/* =====================================
   村民記憶對話
===================================== */

function getNPCMemoryDialogue(npc) {

    const name = npc.userData.title;

    const data = npcRelationshipData[name];

    if (!data) return null;

    const count = data.conversations;

    if (count >= 10) {

        return "你最近常常來找我聊天，我真的很開心！";

    }

    if (count >= 5) {

        return "我們已經聊過好多次了呢！";

    }

    if (count >= 2) {

        return "又見面了！很高興你來找我！";

    }

    return null;

}


/* =====================================
   更新村民聊天紀錄
===================================== */

function recordNPCConversation(npc) {

    const name = npc.userData.title;

    const data = npcRelationshipData[name];

    if (!data) return;

    data.conversations++;

    addNPCAffection(npc, 3);

}


/* =====================================
   記憶對話優先判斷
===================================== */

function getNPCGreeting(npc) {

    const memory = getNPCMemoryDialogue(npc);

    if (memory) {

        return memory;

    }

    return getNPCDialogue(npc, true);

}


/* =====================================
   村民專屬事件
===================================== */

const npcSpecialEvents = {

    "春子": {
        affection: 10,
        title: "櫻花的約定",
        description: "春子邀請你一起欣賞櫻花。",
        dialogue: "下次我們一起來看櫻花吧！"
    },

    "健太": {
        affection: 10,
        title: "村落散步",
        description: "健太邀請你一起探索村落。",
        dialogue: "有空我們一起去村落外面探險吧！"
    },

    "美代": {
        affection: 30,
        title: "長者的故事",
        description: "美代願意分享村落的歷史。",
        dialogue: "讓我告訴你這座村子的故事吧。"
    },

    "隆": {
        affection: 30,
        title: "石燈籠的秘密",
        description: "隆分享了古老石燈籠的故事。",
        dialogue: "這些石燈籠承載著村落的回憶。"
    },

    "櫻": {
        affection: 10,
        title: "粉色花瓣",
        description: "櫻送給你一片美麗的花瓣。",
        dialogue: "這片花瓣送給你，希望你喜歡！"
    },

    "太郎": {
        affection: 30,
        title: "豐收的季節",
        description: "太郎分享農田豐收的喜悅。",
        dialogue: "今年的收成非常好呢！"
    },

    "花子": {
        affection: 10,
        title: "花朵的祝福",
        description: "花子送你一朵漂亮的花。",
        dialogue: "這朵花送給你，祝你今天愉快！"
    },

    "信": {
        affection: 30,
        title: "木匠的技藝",
        description: "信分享傳統木工的技術。",
        dialogue: "好的木工需要耐心與細心。"
    },

    "千代": {
        affection: 30,
        title: "溫暖的回憶",
        description: "千代分享她年輕時的回憶。",
        dialogue: "以前的村落也有很多美好的故事。"
    },

    "大輔": {
        affection: 10,
        title: "冒險邀請",
        description: "大輔邀請你探索村落。",
        dialogue: "下次一起去遠方看看吧！"
    },

    "由美": {
        affection: 10,
        title: "微笑的禮物",
        description: "由美分享她的快樂。",
        dialogue: "只要保持微笑，每天都會很棒！"
    },

    "一郎": {
        affection: 30,
        title: "傳統的智慧",
        description: "一郎分享村落的傳統文化。",
        dialogue: "文化需要一代一代傳承下去。"
    }

};


/* =====================================
   檢查事件解鎖
===================================== */

function checkNPCSpecialEvent(npc) {

    const name = npc.userData.title;

    const event = npcSpecialEvents[name];

    const relationship = npcRelationshipData[name];

    if (!event || !relationship) return null;

    if (
        relationship.affection >= event.affection &&
        !relationship.unlockedEvents.includes(event.title)
    ) {

        relationship.unlockedEvents.push(
            event.title
        );

        return event;

    }

    return null;

}




