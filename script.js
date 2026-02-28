gsap.registerPlugin(ScrollTrigger);

// Reveal animation
gsap.utils.toArray(".reveal").forEach(el => {
  gsap.from(el,{
    opacity:0,
    y:40,
    duration:1,
    ease:"power3.out",
    scrollTrigger:{
      trigger:el,
      start:"top 85%"
    }
  });
});

// Counter animation
document.querySelectorAll(".counter").forEach(counter=>{
  const updateCount=()=>{
    const target=+counter.getAttribute("data-target");
    const count=+counter.innerText;
    const increment=target/100;

    if(count<target){
      counter.innerText=Math.ceil(count+increment);
      setTimeout(updateCount,20);
    } else{
      counter.innerText=target+"+";
    }
  };

  ScrollTrigger.create({
    trigger:counter,
    start:"top 90%",
    onEnter:updateCount
  });
});