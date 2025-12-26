document.addEventListener("DOMContentLoaded", () => {
    const card = document.querySelectorAll('.cards');
    const newObrs = new IntersectionObserver((entries)=> {
        entries.forEach((entry) => {
            if (entry.isIntersecting){
                entry.target.classList.add('muncul');

                newObrs.unobserve(entry.target);
            }
        });
    });

    card.forEach((card)=>{
        newObrs.observe(card);
    });

});