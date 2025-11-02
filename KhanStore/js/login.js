document.addEventListener('DOMContentLoaded', ()=>{
  const form = document.getElementById('login-form');
  if(!form) return;
  form.addEventListener('submit', async e=>{
    e.preventDefault();
    const email = document.getElementById('email').value;
    const pw = document.getElementById('password').value;
    try{
      await auth.signInWithEmailAndPassword(email,pw);
      alert('Login successful');
      location.href = 'admin/index.html';
    }catch(err){ alert('Login failed: '+ err.message); }
  });
});
