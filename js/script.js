
window.addEventListener('scroll', handleScroll);
window.addEventListener('resize', handleScroll);

function handleScroll() {
  var scrollPos = document.documentElement.scrollTop || document.body.scrollTop;
  fixDancer(scrollPos);
}

function fixDancer(scrollPos) {
  var dancer = document.querySelector('.dancer');
  var left = document.querySelector('.dancer .fix .left');

  if (!dancer || !left) return;

  var dancerTop = dancer.offsetTop;
  var dancerHeight = dancer.offsetHeight;
  var dancerBottom = dancerTop + dancerHeight;
  var leftHeight = left.offsetHeight;

  var endOffset = 1000;

  if (scrollPos >= dancerTop && scrollPos < dancerBottom - leftHeight - endOffset) {
    left.classList.add('on');
    left.classList.remove('end');

  } else if (scrollPos >= dancerBottom - leftHeight - endOffset) {
    left.classList.remove('on');
    left.classList.add('end');

  } else {
    left.classList.remove('on');
    left.classList.remove('end');
  }
}

$(window).on('scroll', function () {
  const scrollTop = $(window).scrollTop();

  const card = $('.fixcard');
  const bg = $('.card-bg');

  const cardTop = card.offset().top;
  const cardHeight = card.outerHeight();
  const cardBottom = cardTop + cardHeight;

  if (scrollTop >= cardTop && scrollTop < cardBottom - bg.outerHeight()) {
    bg.addClass('fixed').removeClass('end');

  } else if (scrollTop >= cardBottom - bg.outerHeight()) {
    bg.removeClass('fixed').addClass('end');

  } else {
    bg.removeClass('fixed end');
  }
});


$(function () {
  gsap.registerPlugin(ScrollTrigger);

  ScrollTrigger.matchMedia({
    '(min-width:1024px)': function () {
      let container = document.querySelector('.project .inner');
      let sections = gsap.utils.toArray('.project .inner > *');

      let totalWidth = 0;
      sections.forEach(el => {
        const style = getComputedStyle(el);
        const marginRight = parseFloat(style.marginRight);
        totalWidth += el.offsetWidth + marginRight;
      });

      const containerStyle = getComputedStyle(container);
      totalWidth += parseFloat(containerStyle.paddingRight);

      gsap.to(container, {
        x: () => -(totalWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: '.project',
          pin: true,
          scrub: 1,
          start: 'top top',
          end: () => "+=" + (totalWidth - window.innerWidth),
        }
      });
    }
  });
});
$(function () {
  gsap.registerPlugin(ScrollTrigger);

  ScrollTrigger.matchMedia({
    '(min-width:1024px)': function () {

      let container = document.querySelector('.highlights ul');
      let items = gsap.utils.toArray('.highlights ul li');

      let totalWidth = 0;
      items.forEach(el => {
        const style = getComputedStyle(el);
        const marginRight = parseFloat(style.marginRight);
        totalWidth += el.offsetWidth + marginRight;
      });

      const containerStyle = getComputedStyle(container);
      totalWidth += parseFloat(containerStyle.paddingRight);

      const extraOffset = 300;

      const scrollLength = totalWidth - window.innerWidth + extraOffset;

      gsap.to(container, {
        x: () => -(scrollLength),
        ease: 'none',
        scrollTrigger: {
          trigger: '.highlights',
          pin: true,
          scrub: 1,
          start: '10% top',
          end: () => "+=" + scrollLength
        }
      });

    }
  });
});
