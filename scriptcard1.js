document.addEventListener('DOMContentLoaded', function(){
    let next = document.querySelector('.next');
    let prev = document.querySelector('.prev');

    next.addEventListener('click', function(){
        let items2 = document.querySelectorAll('.item2');
        document.querySelector('.slide2').appendChild(items2[0]);
    });

    prev.addEventListener('click', function(){
        let items2 = document.querySelectorAll('.item2');
        document.querySelector('.slide2').prepend(items2[items2.length - 1]);
    });
});