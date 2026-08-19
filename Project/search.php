<?php
require 'config.php'; // this provides $conn using MySQLi

$searchTerm = isset($_GET['query']) ? trim($_GET['query']) : '';
$results = [];

if (!empty($searchTerm)) {
    $stmt = $conn->prepare("SELECT * FROM products WHERE name LIKE CONCAT('%', ?, '%') OR category LIKE CONCAT('%', ?, '%')");
    $stmt->bind_param("ss", $searchTerm, $searchTerm);
    $stmt->execute();
    $results = $stmt->get_result();
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Search Results</title>
  <style>
    body { font-family: Arial; padding: 20px; }
    .product { margin-bottom: 20px; border: 1px solid #ccc; padding: 10px; border-radius: 6px; }
    .product img { max-width: 200px; margin-bottom: 10px; }
    .no-results { font-size: 18px; color: #888; }
    a.back-link { text-decoration: none; color: #007BFF; display: inline-block; margin-top: 20px; }
  </style>
</head>
<body>

  <h1>Search Results for "<?php echo htmlspecialchars($searchTerm); ?>"</h1>

  <?php if (!empty($searchTerm)): ?>
    <?php if ($results && $results->num_rows > 0): ?>
      <?php while ($product = $results->fetch_assoc()): ?>
        <div class="product">
          <h2><?php echo htmlspecialchars($product['name']); ?></h2>
          <p><strong>Category:</strong> <?php echo htmlspecialchars($product['category']); ?></p>
          <p><?php echo htmlspecialchars($product['description']); ?></p>
          <?php if (!empty($product['image_url'])): ?>
            <img src="<?php echo htmlspecialchars($product['image_url']); ?>" alt="<?php echo htmlspecialchars($product['name']); ?>">
          <?php endif; ?>
        </div>
      <?php endwhile; ?>
    <?php else: ?>
      <p class="no-results">No products found.</p>
    <?php endif; ?>
  <?php else: ?>
    <p class="no-results">Please enter a search term.</p>
  <?php endif; ?>

  <a href="index.php" class="back-link">← Back to Home</a>
</body>
</html>
