<?php
session_start();
include 'config.php';

$error = "";

if ($_SERVER["REQUEST_METHOD"] === "POST" && isset($_POST["submit"])) {
  $email = trim($_POST["email"]);
  $pass = trim($_POST["password"]);

  $query = "SELECT * FROM user WHERE email = ?";
  $stmt = $conn->prepare($query);
  $stmt->bind_param("s", $email);
  $stmt->execute();
  $result = $stmt->get_result();
  $user = $result->fetch_assoc();

  if ($user) {
    if (password_verify($pass, $user["password"])) {
      $_SESSION['username'] = $user["username"];

      if ($user["email"] === "admin@email.com") {
        header("Location: dashbourd.php");
      } else {
        header("Location: index.php");
      }
      exit;
    } else {
      $error = "Wrong password";
    }
  } else {
    $error = "Email not found";
  }

  $stmt->close();
  $conn->close();
}
?>
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Login</title>
  <link href="AccCss.css" rel="stylesheet" />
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
    <form action="login.php" method="POST">
      <h1>Login</h1>
      <div class="formContainer">

        <label for="email">Email</label>
        <input id="email" name="email" type="email" required />

        <label for="password">Password</label>
        <input id="password" name="password" type="password" required />


        <button class="btn" name="submit" type="submit">Login</button>

        <?php if (!empty($error)) {
          echo "<p class='error-message'>$error</p>";
        } ?>
      </div>

      <p id="plog">
        Don't have an account? <a href="CreateAcc.php">Sign up then!</a>
      </p>
    </form>
  </div>

  <script src="AccJs.js"></script>
</body>

</html>