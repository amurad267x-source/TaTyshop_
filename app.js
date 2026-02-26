body {
  margin:0;
  background:#0f1115;
  color:#fff;
  font-family:Arial;
}

.container {
  max-width:1200px;
  margin:auto;
  padding:20px;
}

.header {
  background:#1a1d23;
  padding:15px 0;
}

.flex-between {
  display:flex;
  justify-content:space-between;
  align-items:center;
}

nav a, nav button {
  margin-left:15px;
  color:white;
  background:none;
  border:none;
  cursor:pointer;
}

.grid {
  display:grid;
  grid-template-columns:repeat(auto-fill,minmax(250px,1fr));
  gap:20px;
}

.card {
  background:#1e222b;
  padding:20px;
}

button.primary {
  background:#005bff;
  border:none;
  padding:12px;
  color:white;
}

.center-box {
  text-align:center;
  margin-top:100px;
}

.center-page {
  display:flex;
  justify-content:center;
  align-items:center;
  height:100vh;
}

.login-card {
  background:#1e222b;
  padding:40px;
}