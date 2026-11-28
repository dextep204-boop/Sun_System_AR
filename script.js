
function createLabel(name, height) {
    const canvas = document.createElement("canvas");

    canvas.width = 512;
    canvas.height = 128;

    const ctx = canvas.getContext("2d");

    ctx.font = "bold 48px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.strokeStyle = "black";
    ctx.lineWidth = 8;
    ctx.strokeText(name, 256, 64);

    ctx.fillStyle = "white";
    ctx.fillText(name, 256, 64);

    const texture = new THREE.CanvasTexture(canvas);

    const material = new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        depthTest: false
    });

    const sprite = new THREE.Sprite(material);

    sprite.scale.set(2.2, 0.55, 1);
    sprite.position.set(0, height, 0);

    const label = document.createElement("a-entity");
    label.setObject3D("mesh", sprite);

    return label;
}

const solarSystem = document.querySelector("#solar-system");

const planets = [
    {
        name: "Меркурій",
        texture: "#mercury",
        size: 0.15,
        distance: 2,
        speed: 5000
    },
    {
        name: "Венера",
        texture: "#venus",
        size: 0.25,
        distance: 3,
        speed: 8000
    },
    {
        name: "Земля",
        texture: "#earth",
        size: 0.28,
        distance: 4,
        speed: 12000
    },
    {
        name: "Марс",
        texture: "#mars",
        size: 0.20,
        distance: 5,
        speed: 16000
    },
    {
        name: "Юпітер",
        texture: "#jupiter",
        size: 0.75,
        distance: 6.5,
        speed: 22000
    },
    {
        name: "Сатурн",
        texture: "#saturn",
        size: 0.60,
        distance: 8,
        speed: 28000
    },
    {
        name: "Уран",
        texture: "#uranus",
        size: 0.40,
        distance: 9.5,
        speed: 34000
    },
    {
        name: "Нептун",
        texture: "#neptune",
        size: 0.38,
        distance: 11,
        speed: 40000
    }
];

planets.forEach((p, i) => {

    const orbit = document.createElement("a-ring");

    orbit.setAttribute("radius-inner", p.distance - 0.012);
    orbit.setAttribute("radius-outer", p.distance + 0.012);
    orbit.setAttribute("segments-theta", 128);
    orbit.setAttribute("rotation", "-90 0 0");
    orbit.setAttribute("color", "#8888aa");

    orbit.setAttribute("material",
        "shader: flat; side: double; opacity: 0.5; transparent: true"
    );

    solarSystem.appendChild(orbit);

    const pivot = document.createElement("a-entity");

    const angle = i * 45;

    pivot.setAttribute("animation", {
        property: "rotation",
        from: `0 ${angle} 0`,
        to: `0 ${angle + 360} 0`,
        dur: p.speed,
        loop: true,
        easing: "linear"
    });

    const container = document.createElement("a-entity");

    container.setAttribute(
        "position", `${p.distance} 0 0`
    );

    const planet = document.createElement("a-sphere");

    planet.setAttribute("radius", p.size);
    planet.setAttribute("src", p.texture);
    planet.setAttribute("segments-width", 64);
    planet.setAttribute("segments-height", 32);

    planet.setAttribute("animation", {
        property: "rotation",
        from: "0 0 0",
        to: "0 360 0",
        dur: 10000,
        loop: true,
        easing: "linear"
    });

    container.appendChild(planet);

if (p.name === "Сатурн") {

    const geometry = new THREE.RingGeometry(
        0.75, 1.15, 128
    );

    const positions = geometry.attributes.position;
    const uv = geometry.attributes.uv;

    for (let i = 0; i < positions.count; i++) {
        const x = positions.getX(i);
        const y = positions.getY(i);
        const radius = Math.sqrt(x * x + y * y);

        uv.setXY(i, (radius - 0.75) / 0.4, 0.5);
    }

    uv.needsUpdate = true;

    const texture = new THREE.TextureLoader().load(
        "textures/saturn_ring_alpha.png"
    );

    const material = new THREE.MeshBasicMaterial({
        map: texture,
        side: THREE.DoubleSide,
        transparent: true,
        alphaTest: 0.05
    });

    const mesh = new THREE.Mesh(geometry, material);

    const ring = document.createElement("a-entity");

    ring.setObject3D("mesh", mesh);
    ring.setAttribute("rotation", "-75 0 0");

    container.appendChild(ring);
}

    const label = createLabel(
        p.name,
        p.size + 0.4
    );

    container.appendChild(label);

    pivot.appendChild(container);
    solarSystem.appendChild(pivot);
});

solarSystem.appendChild(
    createLabel("Сонце", 1.8)
);
