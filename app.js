// Fade-in posts on scroll
const posts = document.querySelectorAll('.post');

window.addEventListener('scroll', () => {
  posts.forEach(post => {
    const top = post.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (top < windowHeight - 100) {
      post.style.opacity = 1;
      post.style.transform = 'translateY(0)';
      post.style.transition = 'all 0.6s ease';
    }
  });
});

// Smooth page transition (optional)
document.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    document.body.style.opacity = 0;
    setTimeout(() => {
      window.location = this.href;
    }, 300);
  });
});
function login(){alert('Login');}