/**
 * Scroll Animation: Zoom & Blur
 * Koppelt de scroll-voortgang aan de transformatie van de achtergrond.
 */

const initScrollZoom = () => {
    const scene = document.querySelector('.scroll-scene');
    const img = document.querySelector('#zoom-bg');
  
    // Controleer of de elementen bestaan om fouten in de console te voorkomen
    if (!scene || !img) return;
  
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const offsetTop = scene.offsetTop;
      const sceneHeight = scene.offsetHeight;
      const windowHeight = window.innerHeight;
  
      // Bereken hoe ver we zijn (0 bij begin, 1 bij einde van de container)
      // We trekken de windowHeight van de sceneHeight af zodat progress op 1 eindigt 
      // zodra de onderkant van de container de onderkant van je scherm raakt.
      let progress = (scrollTop - offsetTop) / (sceneHeight - windowHeight);
  
      // Beperk de waarde tussen 0 en 1
      progress = Math.max(0, Math.min(progress, 1));
  
      // --- CONFIGURATIE WAARDEN ---
      const minScale = 0.3; // De begin-grootte (50%)
      const maxScale = 1.3; // De eind-grootte (130%)
      const maxBlur = 15;   // Maximale blur in pixels
      const startOpacity = 1;   // Start op 1
      const endOpacity = 0.6;   // Eindig op 0.6
      // ----------------------------
  
      // Bereken de actuele waarden op basis van de scroll-voortgang
      const currentScale = minScale + (progress * (maxScale - minScale));
      const currentBlur = progress * maxBlur;
      const currentOpacity = startOpacity - (progress * (startOpacity - endOpacity));
  
      // Pas de stijlen toe via requestAnimationFrame voor maximale soepelheid
      requestAnimationFrame(() => {
        img.style.transform = `scale(${currentScale})`;
        img.style.filter = `blur(${currentBlur}px)`;
        img.style.opacity = currentOpacity;
      });
    };
  
    // Luister naar het scroll-event
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Voer het één keer uit bij het laden zodat de beginstand goed staat
    handleScroll();
  };
  
  // Start de functie wanneer de DOM geladen is
  document.addEventListener('DOMContentLoaded', initScrollZoom);
  
  //   deze code is van chat-gpt