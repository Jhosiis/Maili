new Vue({
  el: "#app",
  data() {
    return {
      isOpenedTop: false,
      items: [
        {
          img1: "images/9.jpeg",
          img2: "images/1.jpeg",
          img3: "images/4.jpeg",
          title: "Siempre feliz",
          isOpen: false,
        },
        {
          img1: "images/8.jpeg",
          img2: "images/2.jpeg",
          img3: "images/vid1.gif",
          title: "Siempre Linda",
          isOpen: false,
        },
        {
          img1: "images/5.jpeg",
          img2: "images/10.jpeg",
          img3: "images/3.jpeg",
          title: "Simplemente tu",
          isOpen: false,
        },
        {
          img1: "images/7.jpeg",
          img2: "images/16.jpeg",
          img3: "images/12.jpeg",
          title: "Te quiero mucho <3",
          isOpen: false,
        },
        // {
        //   img1: "images/CAT HERO1.jpg",
        //   img2: "images/cat hero2.jpg",
        //   img3: "images/cat hero3.jpg",
        //   title: "HERO",
        //   isOpen: false,
        // },
      ],
    };
  },
  methods: {
    topOpen() {
      this.isOpenedTop = !this.isOpenedTop;
    },

// ...
    open(idx, isOpen) {
      if (this.isOpenedTop) {
        this.items[idx].isOpen = !isOpen;
        
        // --- LÍNEAS A AÑADIR ---
        const backgroundAudio = document.getElementById('myAudio');
        if (backgroundAudio && backgroundAudio.paused) {
          backgroundAudio.play().catch(e => console.error("Error al reanudar audio:", e));
        }
        // --- FIN DE LÍNEAS A AÑADIR ---
      }
    },
// ...
    reset() {
      this.items.forEach((item) => (item.isOpen = false));
      this.isOpenedTop = false;
    },
  },
});


// const eyeballs = document.getElementsByClassName('eyeball');

// window.addEventListener('mousemove', (e) => {
//   for (let el of eyeballs) {
//     var x_cursor = e.pageX;
//     var y_cursor = e.pageY;

//     var rect = el.getBoundingClientRect();

//     var x_eyeball = rect.left + rect.width / 2;
//     var y_eyeball = rect.top + rect.height / 2;

//     var angle = -Math.atan2(x_cursor - x_eyeball, y_cursor - y_eyeball) * (180 / Math.PI) - 180;
    
//     el.style.transform = `rotate(${angle}deg)`;
//   }
// })