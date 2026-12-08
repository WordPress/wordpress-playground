---
title: php-wasm/node
slug: /developers/local-development/php-wasm-node
description: वर्डप्रेस प्लेग्राउंड WebAssembly वर चालणारे PHP Node.js मध्ये आणते, ज्यामुळे नेटिव्ह इन्स्टॉलेशनशिवाय सर्व्हर-साईड एक्झिक्युशन, डेटा प्रोसेसिंग आणि टेस्टिंग करता येते.
---

# Node.js मध्ये वर्डप्रेस प्लेग्राउंड वापरणे {#using-wordpress-playground-in-nodejs}

<!--
# Using WordPress Playground in Node.js
-->

हा WebAssembly प्रोजेक्ट असल्याने, आपण वर्डप्रेस प्लेग्राउंड Node.js मध्येही वापरू शकता.

<!--
As a WebAssembly project, you can also use WordPress Playground in Node.js.
-->

मूलभूत WebAssembly PHP रनटाइमवर थेट नियंत्रण हवे असल्यास, [@php-wasm/node पॅकेज](https://npmjs.org/@php-wasm/node) पाहा. ते वर्डप्रेस प्लेग्राउंडची साधने वापरत असलेला Node.js लोडर आणि रनटाइम इंटिग्रेशन्स पुरवते. कंपाईल केलेल्या बायनरीज `@php-wasm/node-8-4` सारख्या आवृत्तीनिहाय पॅकेजेसमध्ये प्रकाशित केल्या जातात.

<!--
If you need direct control over the underlying WebAssembly PHP runtime, take a
look at the [@php-wasm/node package](https://npmjs.org/@php-wasm/node). It
provides the Node.js loader and runtime integrations used by WordPress
Playground tools. The compiled binaries are published in version-specific
packages such as `@php-wasm/node-8-4`.
-->

`@php-wasm/universal`, Node.js आणि वेब ॲडॅप्टर्स, आणि आवृत्तीनिहाय पॅकेजेस एकमेकांशी कसे जुळतात हे जाणून घेण्यासाठी [PHP.wasm पॅकेजेस](/developers/architecture/php-wasm-packages) पाहा. कमी डिपेंडन्सीज असलेला, खालच्या स्तरावरील, एकाच आवृत्तीचा सेटअपही त्या पृष्ठावर समजावून सांगितला आहे.

<!--
See [PHP.wasm packages](/developers/architecture/php-wasm-packages) to learn
how `@php-wasm/universal`, the Node.js and web adapters, and the version-specific
packages fit together. That page also explains the lower-level, single-version
setup with a smaller dependency footprint.
-->

Classes, Functions, Interfaces आणि Type Aliases ची [संपूर्ण यादी](/api/node) पाहा.

<!--
Consult the [complete list](/api/node) of Classes, Functions, Interfaces, and Type Aliases.
-->

## Node.js साठी WebAssembly PHP {#webassembly-php-for-nodejs}

<!--
## WebAssembly PHP for Node.js
-->

`@php-wasm/node` आणि एखादे आवृत्तीनिहाय पॅकेज मिळून Node.js साठी ऑप्टिमाइझ केलेला कंपाईल्ड PHP रनटाइम आणि JavaScript API पुरवतात. PHP इन-मेमरी फाईलसिस्टिमसह सुरू होते; होस्टवरील पाथ्स माउंट करण्यासाठी Node.js फाईलसिस्टिम हेल्पर्स वापरा. आपण कस्टम WebSocket-to-TCP प्रॉक्सी जोडल्यास रनटाइमला नेटवर्क वापरता येते.

<!--
Together, `@php-wasm/node` and a version-specific package provide the compiled
PHP runtime and JavaScript API optimized for Node.js. PHP starts with an
in-memory filesystem; use the Node.js filesystem helpers to mount host paths.
The runtime can access the network if you plug in a custom WebSocket-to-TCP
proxy.
-->

### मूलभूत वापर {#basic-usage}

<!--
### Basic usage
-->

```javascript
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';

const php = new PHP(await loadNodeRuntime('8.3'));
const output = await php.runStream({
	code: '<?php phpinfo(); ?>',
});
console.log(await output.stdoutText);
```

### एकच PHP आवृत्ती थेट लोड करा {#load-one-php-version-directly}

<!--
### Load one PHP version directly
-->

इन्स्टॉलेशनचा आकार महत्त्वाचा असल्यास आणि आपल्याला फक्त सामायिक, खालच्या स्तरावरील PHP API हवे असल्यास, आपण `@php-wasm/node` वगळून त्याऐवजी एकच Node.js बिल्ड इन्स्टॉल करू शकता:

<!--
If installation size matters and you only need the shared, low-level PHP API,
you can omit `@php-wasm/node` and install one Node.js build instead:
-->

```bash
npm install @php-wasm/universal @php-wasm/node-8-4
```

ह्या पद्धतीत नेटवर्किंग, फाईल लॉकिंग आणि एक्स्टेंशन लोडिंगसारखा Node.js-विशिष्ट सेटअप वगळला जातो. संपूर्ण उदाहरण आणि फायदे-तोटे जाणून घेण्यासाठी [एकच PHP आवृत्ती थेट लोड करा](/developers/architecture/php-wasm-packages#load-one-php-version-directly) पाहा.

<!--
This approach bypasses Node.js-specific setup such as networking, file locking,
and extension loading. See
[Load one PHP version directly](/developers/architecture/php-wasm-packages#load-one-php-version-directly)
for the complete example and tradeoffs.
-->

### PHP एक्स्टेंशन्स लोड करणे {#loading-php-extensions}

<!--
### Loading PHP extensions
-->

PHP सुरू होण्यापूर्वी ऐच्छिक एक्स्टेंशन्स सक्षम करण्यासाठी `extensions` लोडर पर्याय वापरा:

<!--
Use the `extensions` loader option to enable optional extensions before PHP
starts:
-->

```javascript
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';

const php = new PHP(
	await loadNodeRuntime('8.4', {
		extensions: ['intl', 'redis', 'memcached', { name: 'xdebug', options: { ideKey: 'PLAYGROUND' } }],
	})
);
```

हीच ॲरे मॅनिफेस्टमधून बाहेरील JSPI `.so` आर्टिफॅक्ट्सही लोड करू शकते:

<!--
The same array can load external JSPI `.so` artifacts from a manifest:
-->

```javascript
const php = new PHP(
	await loadNodeRuntime('8.4', {
		extensions: [
			{
				source: {
					format: 'manifest',
					manifestUrl: './dist/wp_mysql_parser/manifest.json',
				},
			},
		],
	})
);
```

बाहेरील एक्स्टेंशन्ससाठी JSPI आवश्यक आहे. Asyncify सपोर्ट फक्त PHP.wasm पॅकेजेससोबत येणाऱ्या एक्स्टेंशन्सपुरताच मर्यादित आहे.

<!--
External extensions require JSPI. Asyncify support is limited to the bundled
extensions shipped with the PHP.wasm packages.
-->

मॅनिफेस्टचे स्वरूप, ब्राउझरमधील वापर, sidecar फाईल्स आणि सुसंगततेबद्दलच्या नोंदींसाठी [PHP एक्स्टेंशन्स लोड करणे](/developers/apis/javascript-api/php-extensions) पाहा.

<!--
See [Loading PHP extensions](/developers/apis/javascript-api/php-extensions)
for manifest format, browser usage, sidecar files, and compatibility notes.
-->

## वापराची उदाहरणे {#use-cases}

<!--
## Use cases
-->

नेटिव्ह PHP इन्स्टॉलेशनशिवाय Node.js मध्ये PHP चालवा. ह्यामुळे डेव्हलपर्सना पुढील सोल्यूशन्स तयार करता येतात:

<!--
Run PHP inside Node.js without a native PHP install. Allow developer to produce the following solutions:
-->

- CI/CD जॉब्स आणि डेव्हलपर टूलिंग.
- शिक्षण आणि वर्डप्रेस वर्कफ्लोला सपोर्ट: इंटरॅक्टिव्ह ट्युटोरियल्स, सँडबॉक्सेस आणि कोडिंग चॅलेंजेस चालवा.
- मजकूर तयार करा आणि सर्व्हरच्या वर्तनाचे प्रोटोटाइप बनवा.
- PHP टेम्पलेट्स वापरून HTML रेंडर करा, आणि रिक्वेस्ट्सचे सिम्युलेशन करण्यासाठी मॉक API एंडपॉइंट्स झटपट तयार करा.

<!--
- CI/CD jobs and developer tooling.
- Support education and WordPress workflows: Power interactive tutorials, sandboxes, and coding challenges.
- Generate content and prototype server behavior.
- Render HTML using PHP templates, and quickly stand up mock API endpoints to simulate requests.
-->

## प्रात्यक्षिक डेमो {#practical-demos}

<!--
## Practical demos
-->

PHP-WASM पॅकेज वापरणारी काही उदाहरणे आम्ही खाली देत आहोत.

<!--
We will list some examples using the PHP-WASM package.
-->

### डेमो 1: फाईल सिस्टिम ऑपरेशन्स {#demo-1-file-system-operations}

<!--
### Demo 1: File system operations
-->

फाईल सिस्टिमशी संवाद साधणाऱ्या PHP स्क्रिप्ट्स चालवा:

<!--
Execute PHP scripts that interact with the file system:
-->

```javascript
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';

const php = new PHP(await loadNodeRuntime('8.3'));

// Create directory structure
php.mkdir('/app/data');

// Write configuration file
await php.writeFile(
	'/app/config.json',
	JSON.stringify({
		app: 'MyApp',
		version: '1.0.0',
		debug: true,
	})
);

// Create and run PHP script that reads the config
await php.writeFile(
	'/app/index.php',
	`<?php
$config = json_decode(file_get_contents('/app/config.json'), true);
echo "Application: " . $config['app'] . "\\n";
echo "Version: " . $config['version'] . "\\n";
echo "Debug Mode: " . ($config['debug'] ? 'ON' : 'OFF') . "\\n";

// List all files
echo "\\nFiles in /app:\\n";
foreach (scandir('/app') as $file) {
    if ($file !== '.' && $file !== '..') {
        echo "  - $file\\n";
    }
}
?>`
);

const result = await php.runStream({ scriptPath: '/app/index.php' });
console.log(await result.stdoutText);
```

### डेमो 2: SQLite डेटाबेस ऑपरेशन्स {#demo-2-sqlite-database-operations}

<!--
### Demo 2: SQLite database operations
-->

डेटा साठवण्यासाठी PHP चे SQLite एक्स्टेंशन वापरा:

<!--
Use PHP's SQLite extension for data storage:
-->

```javascript
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';

const php = new PHP(await loadNodeRuntime('8.3'));

// Create directory for database
php.mkdir('/data');

// Create database, insert data, and query
const result = await php.runStream({
	code: `<?php
// Create/connect to SQLite database
$db = new SQLite3('/data/app.db');

// Create table
$db->exec('CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)');

// Insert sample data
$stmt = $db->prepare('INSERT INTO users (name, email) VALUES (?, ?)');
$users = [
    ['Alice Johnson', 'alice@example.com'],
    ['Bob Smith', 'bob@example.com'],
    ['Charlie Davis', 'charlie@example.com']
];

foreach ($users as $user) {
    $stmt->bindValue(1, $user[0]);
    $stmt->bindValue(2, $user[1]);
    $stmt->execute();
}

// Query data
echo "All Users:\\n";
echo str_repeat('-', 50) . "\\n";
$results = $db->query('SELECT * FROM users ORDER BY name');
while ($row = $results->fetchArray(SQLITE3_ASSOC)) {
    echo "ID: {$row['id']} | {$row['name']} ({$row['email']})\\n";
}

$db->close();
?>`,
});

console.log(await result.stdoutText);

// Database file persists in the virtual file system
const dbExists = await php.fileExists('/data/app.db');
console.log('\nDatabase persisted:', dbExists);
```

### डेमो 3: अपलोड केलेल्या फाईल्सवर प्रक्रिया (ZIP आर्काइव्ह्ज) {#demo-3-processing-uploaded-files-zip-archives}

<!--
### Demo 3: Processing uploaded files (ZIP archives)
-->

PHP चे Libzip एक्स्टेंशन वापरून ZIP फाईल्सवर प्रक्रिया करा:

<!--
Process ZIP files using PHP's Libzip extension:
-->

```javascript
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';

const php = new PHP(await loadNodeRuntime('8.3'));

// Create sample files
php.mkdir('/uploads');
await php.writeFile('/uploads/readme.txt', 'This is a sample text file');
await php.writeFile('/uploads/data.json', JSON.stringify({ name: 'Test', version: '1.0' }));

// Create, process, and extract ZIP archive
const result = await php.runStream({
	code: `<?php
// Create ZIP archive
$zip = new ZipArchive();
$zip->open('/uploads/archive.zip', ZipArchive::CREATE);
$zip->addFromString('readme.txt', file_get_contents('/uploads/readme.txt'));
$zip->addFromString('data.json', file_get_contents('/uploads/data.json'));
$zip->addFromString('info.txt', 'Created with PHP WASM');
$zip->close();

echo "ZIP archive created successfully\\n\\n";

// Read and display archive contents
$zip->open('/uploads/archive.zip');
echo "Archive Contents:\\n";
echo str_repeat('=', 50) . "\\n";

for ($i = 0; $i < $zip->numFiles; $i++) {
    $stat = $zip->statIndex($i);
    $size = round($stat['size'] / 1024, 2);
    echo sprintf("%-40s %10s KB\\n", $stat['name'], $size);
}

// Extract files
$zip->extractTo('/uploads/extracted/');
$zip->close();

echo "\\nExtracted successfully to /uploads/extracted/\\n";

// List extracted files
echo "\\nExtracted Files:\\n";
$files = new RecursiveIteratorIterator(
    new RecursiveDirectoryIterator('/uploads/extracted/')
);
foreach ($files as $file) {
    if ($file->isFile()) {
        echo "  " . $file->getPathname() . "\\n";
    }
}
?>`,
});

console.log(await result.stdoutText);
```

### डेमो 4: HTTP रिक्वेस्ट/रिस्पॉन्स पॅटर्न {#demo-4-http-requestresponse-pattern}

<!--
### Demo 4: HTTP request/response pattern
-->

रिक्वेस्ट हँडलर्ससह वेब सर्व्हरच्या वर्तनाचे सिम्युलेशन करा:

<!--
Simulate web server behavior with request handlers:
-->

```javascript
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';

const php = new PHP(await loadNodeRuntime('8.3'));

// Set up a simple API endpoint
await php.mkdir('/www/api');
await php.writeFile(
	'/www/api/users.php',
	`<?php
header('Content-Type: application/json');

// Parse request
$method = $_SERVER['REQUEST_METHOD'];
$input = json_decode(file_get_contents('php://input'), true);

// Simple routing
switch ($method) {
    case 'GET':
        echo json_encode([
            'users' => [
                ['id' => 1, 'name' => 'John Doe'],
                ['id' => 2, 'name' => 'Jane Smith']
            ]
        ]);
        break;
        
    case 'POST':
        $name = $input['name'] ?? 'Unknown';
        echo json_encode([
            'success' => true,
            'user' => [
                'id' => 3,
                'name' => $name
            ],
            'message' => "User $name created"
        ]);
        break;
        
    default:
        http_response_code(405);
        echo json_encode(['error' => 'Method not allowed']);
}
?>`
);

// Make GET request
const getResponse = await php.runStream({
	scriptPath: '/www/api/users.php',
	env: {
		REQUEST_METHOD: 'GET',
		SERVER_NAME: 'localhost',
		SERVER_PORT: '80',
	},
});
console.log('GET Response:', await getResponse.stdoutText);

// Make POST request
const postResponse = await php.runStream({
	scriptPath: '/www/api/users.php',
	env: {
		REQUEST_METHOD: 'POST',
		SERVER_NAME: 'localhost',
		SERVER_PORT: '80',
	},
	body: JSON.stringify({ name: 'Alice Wonder' }),
});
console.log('\\nPOST Response:', await postResponse.stdoutText);
```

### डेमो 5: टेम्पलेट रेंडरिंग इंजिन {#demo-5-template-rendering-engine}

<!--
### Demo 5: Template rendering engine
-->

डायनॅमिक मजकुरासाठी PHP चा टेम्पलेटिंग इंजिन म्हणून वापर करा:

<!--
Use PHP as a templating engine for dynamic content:
-->

```javascript
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';

const php = new PHP(await loadNodeRuntime('8.3'));

// Create templates directory
php.mkdir('/templates');

// Create template
await php.writeFile(
	'/templates/email.php',
	`<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; }
        .header { background: #4CAF50; color: white; padding: 20px; }
        .content { padding: 20px; }
        .footer { background: #f1f1f1; padding: 10px; text-align: center; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Welcome, <?= htmlspecialchars($name) ?>!</h1>
    </div>
    <div class="content">
        <p>Thank you for registering with <?= $appName ?>.</p>
        <p>Your account details:</p>
        <ul>
            <li><strong>Email:</strong> <?= htmlspecialchars($email) ?></li>
            <li><strong>Member Since:</strong> <?= date('F j, Y', $timestamp) ?></li>
        </ul>
        <p>You now have access to the following features:</p>
        <ul>
            <?php foreach ($features as $feature): ?>
                <li><?= htmlspecialchars($feature) ?></li>
            <?php endforeach; ?>
        </ul>
    </div>
    <div class="footer">
        <p>&copy; <?= date('Y') ?> <?= $appName ?>. All rights reserved.</p>
    </div>
</body>
</html>`
);

// Render template with data
const templateData = {
	name: 'Priya Sharma',
	email: 'priya@example.com',
	appName: 'MyAwesomeApp',
	timestamp: Math.floor(Date.now() / 1000),
	features: ['Dashboard Access', 'API Integration', 'Premium Support', 'Custom Branding'],
};

// Pass data to template via environment variables or files
await php.writeFile('/template-data.json', JSON.stringify(templateData));

const result = await php.runStream({
	code: `<?php
    $data = json_decode(file_get_contents('/template-data.json'), true);
    extract($data);
    include '/templates/email.php';
  ?>`,
});

console.log(await result.stdoutText);
// Now you have rendered HTML that can be sent via email or saved
```

### डेमो 6: रिअल-टाइम कोड एक्झिक्युशन आणि स्ट्रीमिंग {#demo-6-real-time-code-execution-and-streaming}

<!--
### Demo 6: Real-time code execution and streaming
-->

PHP चे आउटपुट तयार होत असतानाच त्यावर प्रक्रिया करा:

<!--
Process PHP output as it's generated:
-->

```javascript
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';

const php = new PHP(await loadNodeRuntime('8.3'));

await php.writeFile(
	'/stream-demo.php',
	`<?php
// Simulate long-running process
echo "Starting process...\\n";
flush();

for ($i = 1; $i <= 10; $i++) {
    echo "Processing item $i/10...\\n";
    flush();
    usleep(100000); // Sleep 100ms
}

echo "Process complete!\\n";
?>`
);

// Run PHP script
const streamedResponse = await php.runStream({
	scriptPath: '/stream-demo.php',
});

streamedResponse.stdout.pipeTo(
	new WritableStream({
		write(chunk) {
			console.log(chunk);
		},
	})
);
```

## इंटिग्रेशन पॅटर्न्स {#integration-patterns}

<!--
## Integration patterns
-->

### पॅटर्न 1: Express.js मिडलवेअर {#pattern-1-expressjs-middleware}

<!--
### Pattern 1: Express.js middleware
-->

Express.js ॲप्लिकेशनमध्ये PHP प्रोसेसिंग समाविष्ट करा:

<!--
Integrate PHP processing into an Express.js application:
-->

```TypeScript
import express from 'express';
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';

const app = express();
const php = new PHP(await loadNodeRuntime('8.3'));

// PHP execution middleware
app.use('/php', async (req, res, next) => {
	try {
		const phpScript = req.query.script || 'index.php';
		const result = await php.runStream({
			scriptPath: `/www/${phpScript}`,
			env: {
				REQUEST_METHOD: req.method,
				QUERY_STRING: new URLSearchParams(
					req.query as Record<string, string>
				).toString(),
				REQUEST_URI: req.url,
			},
		});

		res.send(await result.stdoutText);
	} catch (error) {
		next(error);
	}
});

app.listen(3000, () => {
	console.log('Server with PHP support running on port 3000');
});
```

### पॅटर्न 2: स्वयंचलित टेस्टिंग {#pattern-2-automated-testing}

<!--
### Pattern 2: Automated testing
-->

PHP कोडसाठी स्वयंचलित टेस्ट्स तयार करा:

<!--
Create automated tests for PHP code:
-->

```TypeScript
import { describe, it, expect, beforeAll } from '@jest/globals';
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';

describe('PHP Functions', () => {
	let php: PHP;

	beforeAll(async () => {
		php = new PHP(await loadNodeRuntime('8.3'));
	});

	it('should calculate sum correctly', async () => {
		const result = await php.run({
			code: `<?php
        function sum($a, $b) {
          return $a + $b;
        }
        echo sum(5, 3);
      ?>`,
		});

		expect(result.text).toBe('8');
	});

	it('should handle JSON operations', async () => {
		const input = { name: 'Test', value: 42 };
		const result = await php.run({
			code: `<?php
        $input = json_decode('${JSON.stringify(input)}', true);
        $output = [
          'received' => $input,
          'doubled' => $input['value'] * 2
        ];
        echo json_encode($output);
      ?>`,
		});

		const output = JSON.parse(result.text);
		expect(output.doubled).toBe(84);
	});
});
```

### पॅटर्न 3: बिल्ड टूल इंटिग्रेशन {#pattern-3-build-tool-integration}

<!--
### Pattern 3: Build tool integration
-->

इतर Node.js साधनांसोबत बिल्ड स्क्रिप्ट्समध्ये वापरा:

<!--
Use in build scripts with other Node.js tools:
-->

```javascript
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';
import fs from 'fs/promises';

async function generateDocumentation() {
	const php = new PHP(await loadNodeRuntime('8.3'));

	// Create output directory
	php.mkdir('/output');

	// Generate documentation
	const result = await php.runStream({
		code: `<?php
echo "Generating documentation...\\n";

$summary = "# Generated Documentation\\n\\n";
$summary .= "Generated at: " . date('Y-m-d H:i:s') . "\\n\\n";

file_put_contents('/output/summary.md', $summary);
echo "Documentation generated successfully!\\n";
?>`,
	});

	console.log(await result.stdoutText);

	// Extract generated docs back to Node.js file system
	await fs.mkdir('./docs', { recursive: true });
	const summaryContent = await php.readFileAsText('/output/summary.md');
	await fs.writeFile('./docs/summary.md', summaryContent);

	console.log('Documentation saved to ./docs/summary.md');
}

generateDocumentation().catch(console.error);
```

## प्रगत वैशिष्ट्ये {#advanced-features}

<!--
## Advanced features
-->

### एन्व्हायर्नमेंट व्हेरिएबल्ससोबत काम करणे {#working-with-environment-variables}

<!--
### Working with environment variables
-->

```javascript
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';

const php = new PHP(await loadNodeRuntime('8.3'));

const result = await php.runStream({
	code: '<?php echo getenv("CUSTOM_VAR"); ?>',
	env: {
		CUSTOM_VAR: 'Hello from Node.js!',
	},
});

console.log(await result.stdoutText);
```

### एरर हँडलिंग {#error-handling}

<!--
### Error handling
-->

```javascript
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';

const php = new PHP(await loadNodeRuntime('8.3'));

try {
	const result = await php.runStream({
		code: '<?php trigger_error("Test error", E_USER_ERROR); ?>',
	});

	const stdout = await result.stdoutText;
	const stderr = await result.stderrText;

	console.log('stdout:', stdout);
	console.log('stderr:', stderr);

	if (stderr) {
		console.error('PHP produced errors:', stderr);
	}
} catch (error: any) {
	console.error('JavaScript Error:', error.message);
}
```

## कार्यक्षमतेबाबत विचार {#performance-considerations}

<!--
## Performance considerations
-->

- **PHP इन्स्टन्सेस पुन्हा वापरा**: नवा PHP इन्स्टन्स तयार करणे खर्चिक असते. शक्य असेल तेव्हा तोच इन्स्टन्स पुन्हा वापरा.
- **बॅच ऑपरेशन्स**: वेगवेगळ्या स्क्रिप्ट्स चालवण्याऐवजी अनेक फाईल ऑपरेशन्स एकत्र करा.
- **मेमरी व्यवस्थापन**: मोठ्या फाईल्सचा कार्यक्षमतेवर परिणाम होऊ शकतो. मोठ्या डेटासेट्ससाठी स्ट्रीमिंगचा विचार करा.
- **कॅशिंग**: कंपाईल केलेल्या PHP स्क्रिप्ट्स आणि वारंवार वापरला जाणारा डेटा कॅश करा.

<!--
- **Reuse PHP instances**: Creating a new PHP instance is expensive. Reuse the same instance when possible.
- **Batch operations**: Group multiple file operations together rather than running separate scripts.
- **Memory management**: Large files may impact performance. Consider streaming for big datasets.
- **Caching**: Cache compiled PHP scripts and frequently accessed data.
-->
