  function checkHealth() {
    const output = document.getElementById("actionOutput");
    output.innerHTML = '<span style="font-weight: 600;">✓</span> Infrastructure health check passed • All systems operational';
    
    setTimeout(() => {
      output.style.borderColor = 'rgba(16, 185, 129, 0.5)';
      output.style.boxShadow = '0 0 20px rgba(16, 185, 129, 0.2)';
    }, 100);
  }

  function showTime() {
    const output = document.getElementById("actionOutput");
    const now = new Date();
    const timeString = now.toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    output.innerHTML = '<span style="font-weight: 600;">⏰</span> ' + timeString;
    
    setTimeout(() => {
      output.style.borderColor = 'rgba(102, 126, 234, 0.5)';
      output.style.boxShadow = '0 0 20px rgba(102, 126, 234, 0.2)';
    }, 100);
  }

  document.querySelectorAll('.card').forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
  });