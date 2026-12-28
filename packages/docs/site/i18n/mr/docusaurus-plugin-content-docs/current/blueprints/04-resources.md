---
title: ब्लूप्रिंट रिसोर्स रेफरन्सेस
slug: /blueprints/steps/resources
description: “रिसोर्स रेफरन्सेस” साठी तांत्रिक संदर्भ. थिम्स, प्लगईन्स आणि कंटेंटसाठी बाह्य फाईल्स कशा वापरायच्या ते जाणून घ्या.
---

# रिसोर्स रेफरन्सेस {#resources-references}

<!--
# Resources References
-->

"रिसोर्स रेफरन्सेस" मुळे आपण ब्लूप्रिंट्समध्ये बाह्य फाईल्स वापरू शकता.

<!--
"Resource References" allow you to use external files in Blueprints.
-->

<div class="callout callout-info">

[`installPlugin`](/blueprints/steps) किंवा [`installTheme`](/blueprints/steps) सारख्या ब्लूप्रिंट स्टेप्सना इन्स्टॉल करायच्या प्लगईन किंवा थिमचे लोकेशन आवश्यक असते.

<!--
Blueprint steps such as [`installPlugin`](/blueprints/steps) or [`installTheme`](/blueprints/steps) require a location of the plugin or theme to be installed.
-->

हे लोकेशन थिम किंवा प्लगईन असलेल्या `.zip` फाईलचे [`URL` संसाधन](#urlreference) म्हणून निश्चित करता येते. अधिकृत वर्डप्रेस डिरेक्टरीजमध्ये प्रकाशित झालेल्या प्लगईन्स/थिम्ससाठी ते [`wordpress.org/plugins`](#corepluginreference) किंवा [`wordpress.org/themes`](#corethemereference) संसाधन म्हणूनही निश्चित करता येते.

<!--
That location can be defined as [a `URL` resource](#urlreference) of the `.zip` file containing the theme or plugin. It can also be defined as a [`wordpress.org/plugins`](#corepluginreference) or [`wordpress.org/themes`](#corethemereference) resource for those plugins/themes published in the official WordPress directories.
-->

</div>

पुढील रिसोर्स रेफरन्सेस उपलब्ध आहेत:

<!--
The following resource references are available:
-->

import TOCInline from '@theme/TOCInline';

<TOCInline toc={toc} />

### URLReference

रिमोट सर्व्हरवर साठवलेल्या फाईल्सचा संदर्भ देण्यासाठी `URLReference` संसाधन वापरले जाते. `URLReference` संसाधन पुढीलप्रमाणे निश्चित केले आहे:

<!--
The `URLReference` resource is used to reference files that are stored on a remote server. The `URLReference` resource is defined as follows:
-->

```typescript
type URLReference = {
	resource: 'url';
	url: string;
};
```

`URLReference` संसाधन वापरण्यासाठी, आपल्याला फाईलची URL द्यावी लागते. उदाहरणार्थ, रिमोट सर्व्हरवर साठवलेल्या "index.html" नावाच्या फाईलचा संदर्भ देण्यासाठी, आपण पुढीलप्रमाणे `URLReference` तयार करू शकता:

<!--
To use the `URLReference` resource, you need to provide the URL of the file. For example, to reference a file named "index.html" that is stored on a remote server, you can create a `URLReference` as follows:
-->

```json
{
	"resource": "url",
	"url": "https://example.com/index.html"
}
```

`url` संसाधन [`installPlugin`](/blueprints/steps) किंवा [`installTheme`](/blueprints/steps) सारख्या ब्लूप्रिंट स्टेप्ससोबत काम करते.
इन्स्टॉल करायच्या प्लगईन किंवा थिमचे लोकेशन निश्चित करण्यासाठी ह्या स्टेप्सना `ResourceType` आवश्यक असतो.

<!--
The `url` resource works with Blueprint steps such as [`installPlugin`](/blueprints/steps) or
[`installTheme`](/blueprints/steps).
These steps require a `ResourceType` to define the location of the plugin or the theme to install.
-->

`"resource": "url"` वापरून आपण प्लगईन/थिम असलेल्या `.zip` चे लोकेशन निश्चित करू शकतो. ऑथेंटिकेशनची गरज नसलेल्या, सार्वजनिकरित्या उपलब्ध URL वर होस्ट केलेल्या बिल्ट ZIP आर्टिफॅक्ट्ससाठी, उदा. रिलीझ ॲसेट, हे वापरा. CI आर्टिफॅक्ट्सच्या थेट-डाउनलोड URL काम करू शकतात, पण त्या बऱ्याचदा अल्पकाळ टिकणाऱ्या किंवा प्रतिबंधित असतात.

<!--
With a `"resource": "url"` we can define the location of a `.zip` containing the plugin/theme. Use this for built ZIP artifacts hosted on a publicly accessible URL that does not require authentication, such as a release asset. CI artifact direct-download URLs can work, but they are often short-lived or restricted.
-->

Git रिपॉझिटरीमध्ये साठवलेल्या सोर्स कोडसाठी, [`git:directory`](/blueprints/steps/resources#gitdirectoryreference) ला प्राधान्य द्या. ते ZIP आर्काइव्हशिवाय ब्रँच, टॅग किंवा कमिटमधून रिपॉझिटरीची उप-डिरेक्टरी फेच करू शकते.

<!--
For source code stored in a Git repository, prefer [`git:directory`](/blueprints/steps/resources#gitdirectoryreference). It can fetch a repository subdirectory from a branch, tag, or commit without requiring a ZIP archive.
-->

`url` संसाधन वापरण्यापूर्वी, URL पुढील गोष्टी पूर्ण करते याची खात्री करा:

<!--
Before using a `url` resource, verify that the URL:
-->

- फाईल थेट डाउनलोड करते. तिने HTML पेज, रिडायरेक्ट चेतावणी, लॉगिन पेज, रिपॉझिटरी फाईल व्ह्यूअर किंवा प्रॉक्सी एरर पेज परत देऊ नये.
- कुकीज, ऑथेंटिकेशन, VPN किंवा तात्पुरत्या ब्राउझर सेशनशिवाय उपलब्ध आहे.
- प्लेग्राउंडला ती फेच करू देणारे CORS हेडर्स पाठवते.
- अपेक्षित फाईल प्रकाराकडे निर्देश करते. आपण दुसरा संसाधन प्रकार वापरत नसल्यास, `installPlugin` आणि `installTheme` ला प्लगईन किंवा थिमचे ZIP आर्काइव्ह लागते.
- उपलब्ध राहील. तात्पुरत्या टनेल URL, ड्राफ्ट रिलीझ ॲसेट्स आणि अल्पकाळ टिकणारे CI आर्टिफॅक्ट्स कालबाह्य होऊ शकतात.
- स्टेपला ZIP अपेक्षित असताना खरेखुरे ZIP आर्काइव्ह आहे. खूप लहान डाउनलोड्सचा अर्थ बऱ्याचदा असा असतो की सर्व्हरने आर्काइव्हऐवजी HTML एरर पेज परत दिले आहे.

<!--
- Downloads the file directly. It must not return an HTML page, redirect warning, login page, repository file viewer, or proxy error page.
- Is available without cookies, authentication, a VPN, or a temporary browser session.
- Sends CORS headers that allow Playground to fetch it.
- Points to the expected file type. `installPlugin` and `installTheme` need a plugin or theme ZIP archive unless you use another resource type.
- Will remain available. Temporary tunnel URLs, draft release assets, and short-lived CI artifacts can expire.
- Is a real ZIP archive when the step expects a ZIP. Very small downloads often mean the server returned an HTML error page instead of the archive.
-->

GitHub सोर्स कोडसाठी, आपण `git:directory` वापरू शकत असाल तर `url` ला रिपॉझिटरी पेजकडे किंवा ब्रँचमधून तयार केलेल्या ZIP कडे निर्देशित करू नका. बिल्ट ZIP आर्टिफॅक्ट्ससाठी `url` आणि सोर्स डिरेक्टरीजसाठी `git:directory` वापरा.

<!--
For GitHub source code, do not point `url` at a repository page or a generated
ZIP from a branch when you can use `git:directory`. Use `url` for built ZIP
artifacts and `git:directory` for source directories.
-->

#### Amazon S3 वर URL संसाधने होस्ट करणे {#hosting-url-resources-on-amazon-s3}

<!--
#### Hosting URL resources on Amazon S3
-->

ऑब्जेक्ट्स सार्वजनिक असतील आणि प्लेग्राउंडच्या रिक्वेस्ट्ससाठी CORS कॉन्फिगर केलेले असेल, तर Amazon S3 ब्लूप्रिंट फाईल्स, ब्लूप्रिंट बंडल्स, प्लगईन ZIP फाईल्स आणि थिम ZIP फाईल्स होस्ट करू शकते. `url` संसाधनात ऑब्जेक्ट URL वापरा. `BUCKET_NAME` च्या जागी बकेटचे नाव आणि `REGION` च्या जागी बकेटचा [AWS Region कोड](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html) टाका:

<!--
Amazon S3 can host Blueprint files, Blueprint bundles, plugin ZIP files, and
theme ZIP files when the objects are public and CORS is configured for
Playground requests. Use the object URL in the `url` resource. Replace
`BUCKET_NAME` with the bucket name and `REGION` with the
[AWS Region code](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html)
for the bucket:
-->

```json
{
	"resource": "url",
	"url": "https://BUCKET_NAME.s3.REGION.amazonaws.com/plugins/example-plugin.zip"
}
```

HTTPS S3 ऑब्जेक्ट URL वापरताना, नावात डॉट्स नसलेल्या बकेट नावांना प्राधान्य द्या. डॉट्स असलेल्या बकेट नावांमुळे व्हर्च्युअल-होस्टेड S3 URL मध्ये सर्टिफिकेट एरर्स येऊ शकतात. आपल्याकडे आधीच डॉट्स असलेले बकेट नाव असल्यास, [Amazon S3 व्हर्च्युअल होस्टिंग डॉक्युमेन्टेशन](https://docs.aws.amazon.com/AmazonS3/latest/userguide/VirtualHosting.html) पहा आणि आपल्या बकेटसाठी काम करणारा URL फॉरमॅट वापरा, उदा. आपल्या सेटअपमध्ये समर्थित असल्यास पाथ-स्टाइल URL:

<!--
Prefer bucket names without dots when using HTTPS S3 object URLs. Bucket names
with dots can cause certificate errors in virtual-hosted S3 URLs. If you already
have a bucket name with dots, review the
[Amazon S3 virtual hosting documentation](https://docs.aws.amazon.com/AmazonS3/latest/userguide/VirtualHosting.html)
and use a URL format that works for your bucket, such as a path-style URL if it
is supported for your setup:
-->

```text
https://s3.REGION.amazonaws.com/BUCKET_NAME/plugins/example-plugin.zip
```

सार्वजनिक S3 बकेटसाठी, प्लेग्राउंडला डाउनलोड करायच्या असलेल्या ऑब्जेक्ट्सना रीड ॲक्सेस द्या. ही पॉलिसी आपण प्लेग्राउंड ॲसेट्ससाठी वापरत असलेल्या प्रीफिक्सेसपुरती मर्यादित ठेवा आणि `BUCKET_NAME` च्या जागी बकेटचे नाव टाका:

<!--
For a public S3 bucket, allow read access to the objects that Playground needs
to download. Scope the policy to the prefixes you use for Playground assets,
and replace `BUCKET_NAME` with the bucket name:
-->

```json
{
	"Version": "2012-10-17",
	"Statement": [
		{
			"Sid": "AllowPublicReadForPlaygroundAssets",
			"Effect": "Allow",
			"Principal": "*",
			"Action": "s3:GetObject",
			"Resource": ["arn:aws:s3:::BUCKET_NAME/blueprints/*", "arn:aws:s3:::BUCKET_NAME/plugins/*", "arn:aws:s3:::BUCKET_NAME/themes/*"]
		}
	]
}
```

ही पॉलिसी काम करण्यासाठी [Amazon S3 Block Public Access](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html) च्या दोन सेटिंग्ज बंद असायला हव्यात: `BlockPublicPolicy`, कारण ती चालू असताना S3 सार्वजनिक बकेट पॉलिसी जोडण्याचे प्रयत्न नाकारते, आणि `RestrictPublicBuckets`, कारण ती चालू असताना सार्वजनिक पॉलिसी असलेले बकेट फक्त AWS सर्व्हिस प्रिन्सिपल्स आणि आपल्या खात्यातील अधिकृत युझर्सच वाचू शकतात. ACL सेटिंग्ज, `BlockPublicAcls` आणि `IgnorePublicAcls`, चालू राहू शकतात, कारण हा सेटअप ACLs नव्हे तर बकेट पॉलिसी वापरतो. S3 बकेट, खाते आणि ऑर्गनायझेशन सेटिंग्जचे सर्वात प्रतिबंधात्मक संयोजन लागू करते, त्यामुळे बकेटने परवानगी दिली असली तरी खाते-स्तरावरील किंवा ऑर्गनायझेशन-स्तरावरील सेटिंग ॲक्सेस रोखू शकते. URL असलेल्या कोणालाही डाउनलोड करता यावेत अशा उद्देशाने असलेल्या ऑब्जेक्ट्ससाठीच सार्वजनिक ॲक्सेस द्या.

<!--
Two [Amazon S3 Block Public Access](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html)
settings must be off for this policy to work: `BlockPublicPolicy`, because S3
rejects attempts to add a public bucket policy while it is on, and
`RestrictPublicBuckets`, because while it is on only AWS service principals and
authorized users in your account can read a bucket with a public policy. The ACL
settings, `BlockPublicAcls` and `IgnorePublicAcls`, can stay on, because this
setup uses a bucket policy, not ACLs. S3 applies the most restrictive
combination of the bucket, account, and organization settings, so an
account-level or organization-level setting can still block access when the
bucket allows it. Only allow public access for objects that are intended to be
downloadable by anyone with the URL.
-->

प्लेग्राउंड वेबसाईटला ते ऑब्जेक्ट्स फेच करता यावेत म्हणून CORS कॉन्फिगर करा. पुढील S3 CORS कॉन्फिगरेशन `https://playground.wordpress.net` कडून येणाऱ्या `GET` आणि `HEAD` रिक्वेस्ट्सना परवानगी देते:

<!--
Configure CORS so the Playground website can fetch those objects. The following
S3 CORS configuration allows `GET` and `HEAD` requests from
`https://playground.wordpress.net`:
-->

```json
[
	{
		"AllowedHeaders": ["*"],
		"AllowedMethods": ["GET", "HEAD"],
		"AllowedOrigins": ["https://playground.wordpress.net"],
		"ExposeHeaders": [],
		"MaxAgeSeconds": 3000
	}
]
```

`AllowedOrigins` फक्त कोणत्या वेबसाईट्स ब्राउझरमधून ऑब्जेक्ट्स वाचू शकतात हे नियंत्रित करते. त्यामुळे ऑब्जेक्ट्स खाजगी होत नाहीत: URL असलेला कोणीही `curl` सारख्या इतर क्लायंट्सद्वारे ते डाउनलोड करू शकतो. आपण स्वतःचा प्लेग्राउंड इन्स्टन्स चालवत असल्यास, तो ज्या ओरिजिनवरून सर्व्ह होतो ते `AllowedOrigins` मध्ये जोडा. ऑब्जेक्ट्स कोणत्याही वेबसाईटवरून फेच व्हावेत अशा उद्देशाने असतील तेव्हाच `AllowedOrigins: ["*"]` वापरा. [बकेट पॉलिसीज](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteAccessPermissionsReqd.html) आणि [CORS कॉन्फिगरेशन](https://docs.aws.amazon.com/AmazonS3/latest/userguide/enabling-cors-examples.html) साठी Amazon S3 डॉक्युमेन्टेशन पहा.

<!--
`AllowedOrigins` only controls which websites can read the objects from a
browser. It does not make the objects private: anyone with the URL can still
download them with other clients, such as `curl`. If you run your own
Playground instance, add the origin it is served from to `AllowedOrigins`.
Use `AllowedOrigins: ["*"]` only when the objects are intended to be fetched
from any website. See the Amazon S3 documentation for
[bucket policies](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteAccessPermissionsReqd.html)
and [CORS configuration](https://docs.aws.amazon.com/AmazonS3/latest/userguide/enabling-cors-examples.html).
-->

S3 वर होस्ट केलेले प्लगईन ZIP इन्स्टॉल करणारा ब्लूप्रिंट हा आहे:

<!--
Here is a Blueprint that installs a plugin ZIP hosted on S3:
-->

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"landingPage": "/wp-admin/plugins.php",
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	},
	"steps": [
		{
			"step": "login",
			"username": "admin",
			"password": "password"
		},
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "url",
				"url": "https://BUCKET_NAME.s3.REGION.amazonaws.com/plugins/example-plugin.zip"
			},
			"options": {
				"activate": true
			}
		}
	]
}
```

`installTheme` आणि `themeData` सोबतही `url` संसाधनाची हीच रचना वापरा:

<!--
Use the same `url` resource shape with `installTheme` and `themeData`:
-->

```json
{
	"step": "installTheme",
	"themeData": {
		"resource": "url",
		"url": "https://BUCKET_NAME.s3.REGION.amazonaws.com/themes/example-theme.zip"
	},
	"options": {
		"activate": true
	}
}
```

S3 मधून ब्लूप्रिंट JSON फाईल किंवा ब्लूप्रिंट बंडल लोड करण्यासाठी, ऑब्जेक्ट URL `?blueprint-url=` ला द्या:

<!--
For loading a Blueprint JSON file or Blueprint bundle from S3, pass the object
URL to `?blueprint-url=`:
-->

```text
https://playground.wordpress.net/?blueprint-url=https://BUCKET_NAME.s3.REGION.amazonaws.com/blueprints/example-blueprint.json
```

### GitDirectoryReference

Git रिपॉझिटरीमधील डिरेक्टरीचा संदर्भ देण्यासाठी `GitDirectoryReference` संसाधन वापरले जाते. प्लगईन किंवा थिम रिपॉझिटरीच्या उप-फोल्डरमध्ये असेल, किंवा आपल्याला विशिष्ट ब्रँच, टॅग किंवा कमिटमधून इन्स्टॉल करायचे असेल, तेव्हा हे उपयुक्त ठरते.

<!--
The `GitDirectoryReference` resource is used to reference a directory inside a Git repository. This is useful when a plugin or theme lives in a subfolder of a repo, or when you want to install from a specific branch, tag, or commit.
-->

```typescript
type GitDirectoryReference = {
	resource: 'git:directory';
	url: string; // Repository URL (https://, ssh git@..., etc.)
	path?: string; // Optional subdirectory inside the repository
	ref: string; // Branch, tag, or commit SHA, for example "HEAD"
	refType?: 'branch' | 'tag' | 'commit'; // Hint for resolving the ref
	'.git'?: boolean; // Experimental: include a .git directory with fetched metadata
};
```

**उदाहरण:**

<!--
**Example:**
-->

```json
{
	"step": "installPlugin",
	"pluginData": {
		"resource": "git:directory",
		"url": "https://github.com/WordPress/block-development-examples",
		"ref": "HEAD",
		"path": "plugins/data-basics-59c8f8"
	},
	"options": {
		"activate": true,
		"targetFolderName": "data-basics"
	}
}
```

**टिपा:**

<!--
**Notes:**
-->

- `ref` साठी ब्रँच किंवा टॅगचे नाव वापरताना, आपल्याला `refType` निर्दिष्ट करावा लागतो (उदा. `"refType": "branch"`). त्याशिवाय फक्त `HEAD` विश्वासार्हपणे शोधला जातो.
- प्लेग्राउंड GitHub आणि GitLab सारखे प्रोव्हायडर्स आपोआप ओळखते.
- रिपॉझिटरी URL च्या शेवटी `.git` प्रत्यय असला किंवा नसला तरी चालते. शेवटचे अतिरिक्त स्लॅश दुर्लक्षित केले जातात.
- हे CORS-प्रॉक्सी फेचेस आणि स्पार्स चेकआउट्स हाताळते, त्यामुळे आपण विशिष्ट उप-डिरेक्टरीज किंवा ब्रँचेसकडे निर्देश करणाऱ्या URL वापरू शकता.
- हे संसाधन [`installPlugin`](/blueprints/steps) आणि [`installTheme`](/blueprints/steps) सारख्या स्टेप्ससोबत वापरता येते.
- Git ला ओळखणाऱ्या साधनांना चेकआउट ओळखता यावा म्हणून, पॅकफाईल्स आणि refs असलेले `.git` फोल्डर समाविष्ट करण्यासाठी `".git": true` सेट करा. सध्या हे निवडलेल्या ref च्या शॅलो क्लोनची प्रत तयार करते.
- फोल्डरचे नाव डीफॉल्टनुसार URL वरून ठरवले जाते (उदा. `https-github-com-WordPress-block-development-examples-HEAD-at-plugins-data-basics-59c8f8`). वरील उदाहरणात दाखवल्याप्रमाणे, ते बदलण्यासाठी स्टेपमध्ये `options.targetFolderName` वापरा.

<!--
- When using a branch or tag name for `ref`, you must specify `refType` (e.g. `"refType": "branch"`). Without it, only `HEAD` is reliably resolved.
- Playground automatically detects providers like GitHub and GitLab.
- Repository URLs may include or omit a trailing `.git` suffix. Extra trailing slashes are ignored.
- It handles CORS-proxied fetches and sparse checkouts, so you can use URLs that point to specific subdirectories or branches.
- This resource can be used with steps like [`installPlugin`](/blueprints/steps) and [`installTheme`](/blueprints/steps).
- Set `".git": true` to include a `.git` folder containing packfiles and refs so Git-aware tooling can detect the checkout. This currently mirrors a shallow clone of the selected ref.
- The folder name is derived from the URL by default (e.g. `https-github-com-WordPress-block-development-examples-HEAD-at-plugins-data-basics-59c8f8`). Use `options.targetFolderName` in the step to override it, as shown in the example above.
-->

### CoreThemeReference

वर्डप्रेस कोअर थिम्सचा संदर्भ देण्यासाठी _CoreThemeReference_ संसाधन वापरले जाते. _CoreThemeReference_ संसाधन पुढीलप्रमाणे निश्चित केले आहे:

<!--
The _CoreThemeReference_ resource is used to reference WordPress core themes. The _CoreThemeReference_ resource is defined as follows:
-->

```typescript
type CoreThemeReference = {
	resource: 'wordpress.org/themes';
	slug: string;
};
```

_CoreThemeReference_ संसाधन वापरण्यासाठी, आपल्याला थिमचा स्लग द्यावा लागतो. उदाहरणार्थ, "Twenty Twenty-One" थिमचा संदर्भ देण्यासाठी, आपण पुढीलप्रमाणे _CoreThemeReference_ तयार करू शकता:

<!--
To use the _CoreThemeReference_ resource, you need to provide the slug of the theme. For example, to reference the "Twenty Twenty-One" theme, you can create a _CoreThemeReference_ as follows:
-->

```json
{
	"resource": "wordpress.org/themes",
	"slug": "twentytwentyone"
}
```

### CorePluginReference

वर्डप्रेस कोअर प्लगईन्सचा संदर्भ देण्यासाठी _CorePluginReference_ संसाधन वापरले जाते. _CorePluginReference_ संसाधन पुढीलप्रमाणे निश्चित केले आहे:

<!--
The _CorePluginReference_ resource is used to reference WordPress core plugins. The _CorePluginReference_ resource is defined as follows:
-->

```typescript
type CorePluginReference = {
	resource: 'wordpress.org/plugins';
	slug: string;
};
```

_CorePluginReference_ संसाधन वापरण्यासाठी, आपल्याला प्लगईनचा स्लग द्यावा लागतो. उदाहरणार्थ, "Akismet" प्लगईनचा संदर्भ देण्यासाठी, आपण पुढीलप्रमाणे _CorePluginReference_ तयार करू शकता:

<!--
To use the _CorePluginReference_ resource, you need to provide the slug of the plugin. For example, to reference the "Akismet" plugin, you can create a _CorePluginReference_ as follows:
-->

```json
{
	"resource": "wordpress.org/plugins",
	"slug": "akismet"
}
```

### VFSReference

व्हर्च्युअल फाईल सिस्टम (VFS) मध्ये साठवलेल्या फाईल्सचा संदर्भ देण्यासाठी _VFSReference_ संसाधन वापरले जाते. VFS ही मेमरीमध्ये साठवलेली फाईल सिस्टम आहे, जिचा वापर ऑपरेटिंग सिस्टमच्या फाईल सिस्टमचा भाग नसलेल्या फाईल्स साठवण्यासाठी करता येतो. _VFSReference_ संसाधन पुढीलप्रमाणे निश्चित केले आहे:

<!--
The _VFSReference_ resource is used to reference files that are stored in a virtual file system (VFS). The VFS is a file system that is stored in memory and can be used to store files that are not part of the file system of the operating system. The _VFSReference_ resource is defined as follows:
-->

```typescript
type VFSReference = {
	resource: 'vfs';
	path: string;
};
```

_VFSReference_ संसाधन वापरण्यासाठी, आपल्याला VFS मधील फाईलचा पाथ द्यावा लागतो. उदाहरणार्थ, VFS च्या रूटमध्ये साठवलेल्या "index.html" नावाच्या फाईलचा संदर्भ देण्यासाठी, आपण पुढीलप्रमाणे _VFSReference_ तयार करू शकता:

<!--
To use the _VFSReference_ resource, you need to provide the path to the file in the VFS. For example, to reference a file named "index.html" that is stored in the root of the VFS, you can create a _VFSReference_ as follows:
-->

```json
{
	"resource": "vfs",
	"path": "/index.html"
}
```

### LiteralReference

कोडमध्ये लिटरल्स म्हणून साठवलेल्या फाईल्सचा संदर्भ देण्यासाठी _LiteralReference_ संसाधन वापरले जाते. _LiteralReference_ संसाधन पुढीलप्रमाणे निश्चित केले आहे:

<!--
The _LiteralReference_ resource is used to reference files that are stored as literals in the code. The _LiteralReference_ resource is defined as follows:
-->

```typescript
type LiteralReference = {
	resource: 'literal';
	name: string;
	contents: string | Uint8Array;
};
```

_LiteralReference_ संसाधन वापरण्यासाठी, आपल्याला फाईलचे नाव आणि तिचा मजकूर द्यावा लागतो. उदाहरणार्थ, "Hello, World!" हा मजकूर असलेल्या "index.html" नावाच्या फाईलचा संदर्भ देण्यासाठी, आपण पुढीलप्रमाणे _LiteralReference_ तयार करू शकता:

<!--
To use the _LiteralReference_ resource, you need to provide the name of the file and its contents. For example, to reference a file named "index.html" that contains the text "Hello, World!", you can create a _LiteralReference_ as follows:
-->

```json
{
	"resource": "literal",
	"name": "index.html",
	"contents": "Hello, World!"
}
```

### BundledReference

ब्लूप्रिंटसोबतच बंडल केलेल्या फाईल्सचा संदर्भ देण्यासाठी `BundledReference` संसाधन वापरले जाते. सर्व आवश्यक संसाधने समाविष्ट असलेले स्वयंपूर्ण ब्लूप्रिंट बंडल्स तयार करण्यासाठी हे विशेषतः उपयुक्त आहे. `BundledReference` संसाधन पुढीलप्रमाणे निश्चित केले आहे:

<!--
The `BundledReference` resource is used to reference files that are bundled with the Blueprint itself. This is particularly useful for creating self-contained Blueprint bundles that include all necessary resources. The `BundledReference` resource is defined as follows:
-->

```typescript
type BundledReference = {
	resource: 'bundled';
	path: string;
};
```

`BundledReference` संसाधन वापरण्यासाठी, आपल्याला बंडलमधील फाईलचा रिलेटिव्ह पाथ द्यावा लागतो. उदाहरणार्थ, ब्लूप्रिंटसोबत बंडल केलेल्या "plugin.php" नावाच्या फाईलचा संदर्भ देण्यासाठी, आपण पुढीलप्रमाणे `BundledReference` तयार करू शकता:

<!--
To use the `BundledReference` resource, you need to provide the relative path to the file within the bundle. For example, to reference a file named "plugin.php" that is bundled with the Blueprint, you can create a `BundledReference` as follows:
-->

```json
{
	"resource": "bundled",
	"path": "plugin.php"
}
```

ब्लूप्रिंट बंडल्स विविध फॉरमॅट्समध्ये वितरित करता येतात, त्यात पुढील समाविष्ट आहेत:

<!--
Blueprint bundles can be distributed in various formats, including:
-->

- टॉप-लेव्हलवर `blueprint.json` फाईल असलेल्या ZIP फाईल्स
- `blueprint.json` फाईल आणि संबंधित संसाधने असलेल्या डिरेक्टरीज
- ब्लूप्रिंट आणि त्याची संसाधने एकत्र होस्ट केलेल्या रिमोट URL

<!--
- ZIP files with a top-level `blueprint.json` file
- Directories containing a `blueprint.json` file and related resources
- Remote URLs where the Blueprint and its resources are hosted together
-->

ब्लूप्रिंट बंडल्सविषयी अधिक माहितीसाठी, [ब्लूप्रिंट बंडल्स](/blueprints/bundles) डॉक्युमेन्टेशन पहा.

<!--
For more information on Blueprint bundles, see the [Blueprint Bundles](/blueprints/bundles) documentation.
-->
