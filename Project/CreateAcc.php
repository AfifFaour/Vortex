<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Create Account</title>
  <link href="AccCss.css" rel="stylesheet"/>
</head>

<body>
  <nav class="navbar">
    <div class="nav-container">
      <a href="index.php" class="nav-logo">
        <img src="images/logo.png" alt="vortex logo" class="logo">
      </a>
    </div>
  </nav>

  <div class="content">
    <h1>Create your account</h1>
    <form action="server.php" method="POST" class="formContainer">
      <!-- Username Field -->
      <label for="username">Username</label>
      <input id="username" name="username" type="text" required />

      <!-- Email Field -->
      <label for="email">Email</label>
      <input id="email" name="email" type="email" required />

      <!-- Password Field -->
      <label for="password">Password</label>
      <input id="password" name="password" type="password" required />

      <button type="submit" class="btn">Create Account</button>
    </form>

    <p id="plog">Already have an account?
<a href="login.php">Login here!</a>
    </p>
  </div>

  <script src="AccJs.js"></script>
</body>

</html>