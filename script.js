// Inicializando a cena 3D
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

// Renderizador WebGL
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('gameContainer').appendChild(renderer.domElement);

// Adicionando uma luz para iluminar a cena
const light = new THREE.PointLight(0xFFFFFF, 1, 100);
light.position.set(0, 10, 10);
scene.add(light);

// Criando uma pista simples
const trackGeometry = new THREE.BoxGeometry(200, 1, 10);
const trackMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const track = new THREE.Mesh(trackGeometry, trackMaterial);
track.position.y = -0.5;
scene.add(track);

// Carro (modelo simples com caixas)
const carGeometry = new THREE.BoxGeometry(4, 1, 2);
const carMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });
const car = new THREE.Mesh(carGeometry, carMaterial);
car.position.y = 0.5;
scene.add(car);

// Função para movimentar o carro
let carSpeed = 0;
let carDirection = 0;

function handleKeyboard() {
    document.addEventListener("keydown", (e) => {
        if (e.key === "ArrowUp" || e.key === "w") {
            carSpeed = 0.1; // Acelera
        }
        if (e.key === "ArrowDown" || e.key === "s") {
            carSpeed = -0.1; // Desacelera ou reverte
        }
        if (e.key === "ArrowLeft" || e.key === "a") {
            carDirection = 0.05; // Vira para a esquerda
        }
        if (e.key === "ArrowRight" || e.key === "d") {
            carDirection = -0.05; // Vira para a direita
        }
    });

    document.addEventListener("keyup", (e) => {
        if (e.key === "ArrowUp" || e.key === "w" || e.key === "ArrowDown" || e.key === "s") {
            carSpeed = 0; // Para o carro quando soltar as teclas de aceleração
        }
        if (e.key === "ArrowLeft" || e.key === "a" || e.key === "ArrowRight" || e.key === "d") {
            carDirection = 0; // Para a rotação
        }
    });
}

// Atualiza a cena a cada quadro
function animate() {
    requestAnimationFrame(animate);

    // Movimentando o carro
    car.position.z += carSpeed;
    car.rotation.y += carDirection;

    // Ajustar a câmera para seguir o carro
    camera.position.x = car.position.x;
    camera.position.z = car.position.z + 10;
    camera.lookAt(car.position);

    renderer.render(scene, camera);
}

handleKeyboard();
animate();
