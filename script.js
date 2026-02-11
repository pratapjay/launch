const BLOG_URL = "https://yourblogsite.com";

let scene = new THREE.Scene();
let camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
let renderer = new THREE.WebGLRenderer({canvas:document.getElementById("threeCanvas"), alpha:true});

renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.z = 5;

let particles;

function createExplosion(){
  const geometry = new THREE.BufferGeometry();
  const vertices = [];

  for(let i=0;i<2000;i++){
    vertices.push(
      (Math.random()-0.5)*10,
      (Math.random()-0.5)*10,
      (Math.random()-0.5)*10
    );
  }

  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices,3));

  const material = new THREE.PointsMaterial({color:0xffffff,size:0.05});
  particles = new THREE.Points(geometry,material);
  scene.add(particles);
}

function animate(){
  requestAnimationFrame(animate);
  if(particles){
    particles.rotation.x += 0.002;
    particles.rotation.y += 0.002;
  }
  renderer.render(scene,camera);
}
animate();

function startLaunch(){
  let count = 10;
  const cd = document.getElementById("countdown");
  const launchSound = document.getElementById("launchSound");
  const bgMusic = document.getElementById("bgMusic");

  cd.innerText = count;

  const timer = setInterval(()=>{
    count--;
    cd.innerText = count;

    if(count<=0){
      clearInterval(timer);
      cd.innerText="";
      document.getElementById("launchSection").style.display="block";

      createExplosion();
      launchSound.play();
      bgMusic.play();
      typeURL();

      setTimeout(()=>{
        window.location.href = BLOG_URL;
      },5000);
    }
  },1000);
}

function typeURL(){
  let i=0;
  const element = document.getElementById("typingUrl");
  const typing = setInterval(()=>{
    element.innerHTML = BLOG_URL.slice(0,i++);
    if(i>BLOG_URL.length) clearInterval(typing);
  },100);
}

function toggleTheme(){
  document.body.classList.toggle("light");
  document.body.classList.toggle("dark");
}

window.addEventListener("resize",()=>{
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth/window.innerHeight;
  camera.updateProjectionMatrix();
});
