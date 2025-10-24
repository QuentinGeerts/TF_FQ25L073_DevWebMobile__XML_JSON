window.addEventListener("DOMContentLoaded", async () => {

  const btn = document.getElementById("login");

  btn.addEventListener("click", () => {
    login();
  })

  const response = await (await (fetch ("http://localhost:8080/api/test/admin", {
    headers: new Headers({
      authorization: "bearer eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJpZCI6MiwidXNlcm5hbWUiOiJEeWxhbiIsInJvbGUiOiJWaXNpdG9yIiwiaWF0IjoxNzYxMzE2MzAyLCJleHAiOjE3NjEzMjM1MDIsImF1ZCI6ImxvY2FsaG9zdCIsImlzcyI6ImxvY2FsaG9zdCJ9.Wvu_SF9Nh3ReP9gZd7Hi-REsnsF9JhNT2Md4ZmuqWzBRIRDyGuOGvpd0l8Y_AgE-P8FyycPw4ERGzjb-ufx5bQ"
    })
  }))).json();

  console.log('response :>> ', response);

  async function login () {

    const response = await (await (fetch ("http://localhost:8080/api/auth/login/", {
      method: "POST",
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email: "bob@example.com", password: "Test1234=" })
    }))).json();
  
    console.log('response :>> ', response);

  }

});
