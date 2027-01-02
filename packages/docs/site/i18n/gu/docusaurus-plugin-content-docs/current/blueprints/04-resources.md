---
title: બ્લુપ્રિન્ટ સંસાધનોના સંદર્ભો
slug: /blueprints/steps/resources
description: બ્લુપ્રિન્ટના "સંસાધનોના સંદર્ભો" માટેની ટેકનિકલ માર્ગદર્શિકા. થીમ્સ, પ્લગઇન્સ અને સામગ્રી માટે બાહ્ય ફાઇલોનો ઉપયોગ કેવી રીતે કરવો તે જાણો.
---

<!-- # Resources References -->

# સંસાધનોના સંદર્ભો (Resources References)

<!-- "Resource References" allow you to use external files in Blueprints. -->

"સંસાધનોના સંદર્ભો" ની મદદથી તમે બ્લુપ્રિન્ટ્સમાં બાહ્ય ફાઇલોનો ઉપયોગ કરી શકો છો.

<div class="callout callout-info">

<!-- Blueprint steps such as [`installPlugin`](/blueprints/steps) or [`installTheme`](/blueprints/steps) require a location of the plugin or theme to be installed. -->

[`installPlugin`](/blueprints/steps) અથવા [`installTheme`](/blueprints/steps) જેવા બ્લુપ્રિન્ટ સ્ટેપ્સને ઇન્સ્ટોલ કરવાના પ્લગઇન અથવા થીમનું સ્થાન જણાવવું જરૂરી છે.

<!-- That location can be defined as [a `URL` resource](#urlreference) of the `.zip` file containing the theme or plugin. It can also be defined as a [`wordpress.org/plugins`](#corepluginreference) or [`wordpress.org/themes`](#corethemereference) resource for those plugins/themes published in the official WordPress directories. -->

તે સ્થાનને થીમ અથવા પ્લગઇન ધરાવતી `.zip` ફાઇલના [`URL` સંસાધન](#urlreference) તરીકે વ્યાખ્યાયિત કરી શકાય છે. વર્ડપ્રેસની સત્તાવાર ડિરેક્ટરીઓમાં પ્રકાશિત થયેલા પ્લગઇન્સ/થીમ્સ માટે તેને [`wordpress.org/plugins`](#corepluginreference) અથવા [`wordpress.org/themes`](#corethemereference) સંસાધન તરીકે પણ વ્યાખ્યાયિત કરી શકાય છે.

</div>

<!-- The following resource references are available: -->

નીચેના સંસાધન સંદર્ભો ઉપલબ્ધ છે:

import TOCInline from '@theme/TOCInline';

<TOCInline toc={toc} />

<!-- ### URLReference -->

### URLReference {#urlreference}

<!-- The `URLReference` resource is used to reference files that are stored on a remote server. The `URLReference` resource is defined as follows: -->

`URLReference` સંસાધનનો ઉપયોગ રિમોટ સર્વર પર રહેલી ફાઇલોનો સંદર્ભ આપવા માટે થાય છે. `URLReference` સંસાધન આ રીતે વ્યાખ્યાયિત થયેલું છે:

```typescript
type URLReference = {
	resource: 'url';
	url: string;
};
```

<!-- To use the `URLReference` resource, you need to provide the URL of the file. For example, to reference a file named "index.html" that is stored on a remote server, you can create a `URLReference` as follows: -->

`URLReference` સંસાધનનો ઉપયોગ કરવા માટે, તમારે ફાઇલની URL આપવી પડશે. ઉદાહરણ તરીકે, રિમોટ સર્વર પર રહેલી "index.html" નામની ફાઇલનો સંદર્ભ આપવા માટે, તમે આ રીતે `URLReference` બનાવી શકો છો:

```json
{
	"resource": "url",
	"url": "https://example.com/index.html"
}
```

<!--
The `url` resource works with Blueprint steps such as [`installPlugin`](/blueprints/steps) or
[`installTheme`](/blueprints/steps).
These steps require a `ResourceType` to define the location of the plugin or the theme to install.
-->

`url` સંસાધન [`installPlugin`](/blueprints/steps) અથવા [`installTheme`](/blueprints/steps) જેવા બ્લુપ્રિન્ટ સ્ટેપ્સ સાથે કામ કરે છે. ઇન્સ્ટોલ કરવાના પ્લગઇન અથવા થીમનું સ્થાન વ્યાખ્યાયિત કરવા માટે આ સ્ટેપ્સને `ResourceType` ની જરૂર હોય છે.

<!-- With a `"resource": "url"` we can define the location of a `.zip` containing the plugin/theme. Use this for built ZIP artifacts hosted on a publicly accessible URL that does not require authentication, such as a release asset. CI artifact direct-download URLs can work, but they are often short-lived or restricted. -->

`"resource": "url"` વડે આપણે પ્લગઇન/થીમ ધરાવતી `.zip` નું સ્થાન વ્યાખ્યાયિત કરી શકીએ છીએ. તેનો ઉપયોગ એવા બિલ્ડ કરેલા ZIP આર્ટિફેક્ટ્સ માટે કરો, જે સાર્વજનિક રીતે ઉપલબ્ધ અને ઓથેન્ટિકેશનની જરૂર ન હોય તેવી URL પર હોસ્ટ કરેલા હોય, જેમ કે રિલીઝ એસેટ. CI આર્ટિફેક્ટની ડાયરેક્ટ ડાઉનલોડ URLs કામ કરી શકે છે, પણ તે ઘણી વાર ટૂંકા સમય માટે જ ચાલે છે અથવા પ્રતિબંધિત હોય છે.

<!-- For source code stored in a Git repository, prefer [`git:directory`](/blueprints/steps/resources#gitdirectoryreference). It can fetch a repository subdirectory from a branch, tag, or commit without requiring a ZIP archive. -->

Git રિપોઝીટરીમાં રહેલા સોર્સ કોડ માટે, [`git:directory`](/blueprints/steps/resources#gitdirectoryreference) ને પ્રાધાન્ય આપો. તે ZIP આર્કાઇવની જરૂર વિના બ્રાન્ચ, ટૅગ અથવા કમિટમાંથી રિપોઝીટરીની સબડિરેક્ટરી મેળવી શકે છે.

<!-- Before using a `url` resource, verify that the URL: -->

`url` સંસાધનનો ઉપયોગ કરતાં પહેલાં, ચકાસો કે URL:

<!--
- Downloads the file directly. It must not return an HTML page, redirect warning, login page, repository file viewer, or proxy error page.
- Is available without cookies, authentication, a VPN, or a temporary browser session.
- Sends CORS headers that allow Playground to fetch it.
- Points to the expected file type. `installPlugin` and `installTheme` need a plugin or theme ZIP archive unless you use another resource type.
- Will remain available. Temporary tunnel URLs, draft release assets, and short-lived CI artifacts can expire.
- Is a real ZIP archive when the step expects a ZIP. Very small downloads often mean the server returned an HTML error page instead of the archive.
-->

- ફાઇલને સીધી ડાઉનલોડ કરે છે. તેના પરથી HTML પેજ, રીડાયરેક્ટ ચેતવણી, લોગિન પેજ, રિપોઝીટરીનું ફાઇલ વ્યૂઅર અથવા પ્રોક્સી એરર પેજ ન મળવું જોઈએ.
- કૂકીઝ, ઓથેન્ટિકેશન, VPN અથવા કામચલાઉ બ્રાઉઝર સેશન વિના ઉપલબ્ધ છે.
- એવા CORS હેડર મોકલે છે, જે પ્લેગ્રાઉન્ડને તે ફાઇલ મેળવવાની મંજૂરી આપે છે.
- અપેક્ષિત પ્રકારની ફાઇલ તરફ નિર્દેશ કરે છે. જો તમે બીજા પ્રકારના સંસાધનનો ઉપયોગ ન કરતા હો, તો `installPlugin` અને `installTheme` ને પ્લગઇન અથવા થીમના ZIP આર્કાઇવની જરૂર હોય છે.
- ઉપલબ્ધ રહેશે. કામચલાઉ ટનલ URLs, ડ્રાફ્ટ રિલીઝની એસેટ્સ અને ટૂંકા ગાળાના CI આર્ટિફેક્ટ્સની સમયમર્યાદા પૂરી થઈ શકે છે.
- જ્યારે સ્ટેપને ZIP ની અપેક્ષા હોય, ત્યારે ખરેખર ZIP આર્કાઇવ છે. ખૂબ નાની ડાઉનલોડનો અર્થ ઘણી વાર એ થાય છે કે સર્વરે આર્કાઇવને બદલે HTML એરર પેજ મોકલ્યું છે.

<!--
For GitHub source code, do not point `url` at a repository page or a generated
ZIP from a branch when you can use `git:directory`. Use `url` for built ZIP
artifacts and `git:directory` for source directories.
-->

GitHub ના સોર્સ કોડ માટે, જ્યારે તમે `git:directory` નો ઉપયોગ કરી શકતા હો, ત્યારે `url` માં રિપોઝીટરીના પેજની અથવા બ્રાન્ચમાંથી જનરેટ થયેલી ZIP ની લિંક ન આપો. બિલ્ડ કરેલા ZIP આર્ટિફેક્ટ્સ માટે `url` નો અને સોર્સ ડિરેક્ટરીઓ માટે `git:directory` નો ઉપયોગ કરો.

<!-- #### Hosting URL resources on Amazon S3 -->

#### Amazon S3 પર URL સંસાધનો હોસ્ટ કરવા {#hosting-url-resources-on-amazon-s3}

<!--
Amazon S3 can host Blueprint files, Blueprint bundles, plugin ZIP files, and
theme ZIP files when the objects are public and CORS is configured for
Playground requests. Use the object URL in the `url` resource. Replace
`BUCKET_NAME` with the bucket name and `REGION` with the
[AWS Region code](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html)
for the bucket:
-->

જ્યારે ઑબ્જેક્ટ્સ સાર્વજનિક હોય અને પ્લેગ્રાઉન્ડની રિક્વેસ્ટ માટે CORS ગોઠવેલું હોય, ત્યારે Amazon S3 પર બ્લુપ્રિન્ટ ફાઇલો, બ્લુપ્રિન્ટ બંડલ્સ, પ્લગઇનની ZIP ફાઇલો અને થીમની ZIP ફાઇલો હોસ્ટ કરી શકાય છે. `url` સંસાધનમાં ઑબ્જેક્ટની URL નો ઉપયોગ કરો. `BUCKET_NAME` ને બદલે બકેટનું નામ અને `REGION` ને બદલે તે બકેટનો [AWS રીજન કોડ](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html) મૂકો:

```json
{
	"resource": "url",
	"url": "https://BUCKET_NAME.s3.REGION.amazonaws.com/plugins/example-plugin.zip"
}
```

<!--
Prefer bucket names without dots when using HTTPS S3 object URLs. Bucket names
with dots can cause certificate errors in virtual-hosted S3 URLs. If you already
have a bucket name with dots, review the
[Amazon S3 virtual hosting documentation](https://docs.aws.amazon.com/AmazonS3/latest/userguide/VirtualHosting.html)
and use a URL format that works for your bucket, such as a path-style URL if it
is supported for your setup:
-->

HTTPS વાળી S3 ઑબ્જેક્ટ URLs નો ઉપયોગ કરતી વખતે, ડોટ વિનાના બકેટ નામોને પ્રાધાન્ય આપો. ડોટવાળા બકેટ નામોથી વર્ચ્યુઅલ-હોસ્ટેડ S3 URLs માં સર્ટિફિકેટ એરર આવી શકે છે. જો તમારી પાસે પહેલેથી જ ડોટવાળું બકેટ નામ હોય, તો [Amazon S3 વર્ચ્યુઅલ હોસ્ટિંગ દસ્તાવેજ](https://docs.aws.amazon.com/AmazonS3/latest/userguide/VirtualHosting.html) જુઓ અને તમારા બકેટ માટે કામ કરતા URL ફોર્મેટનો ઉપયોગ કરો, જેમ કે તમારા સેટઅપમાં સપોર્ટેડ હોય તો પાથ-સ્ટાઇલ URL:

```text
https://s3.REGION.amazonaws.com/BUCKET_NAME/plugins/example-plugin.zip
```

<!--
For a public S3 bucket, allow read access to the objects that Playground needs
to download. Scope the policy to the prefixes you use for Playground assets,
and replace `BUCKET_NAME` with the bucket name:
-->

સાર્વજનિક S3 બકેટ માટે, પ્લેગ્રાઉન્ડને ડાઉનલોડ કરવાના ઑબ્જેક્ટ્સ વાંચવાની મંજૂરી આપો. પૉલિસીને ફક્ત તે પ્રીફિક્સ પૂરતી મર્યાદિત રાખો જેનો ઉપયોગ તમે પ્લેગ્રાઉન્ડની એસેટ્સ માટે કરો છો, અને `BUCKET_NAME` ને બદલે બકેટનું નામ મૂકો:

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

આ પૉલિસી કામ કરે તે માટે [Amazon S3 Block Public Access](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html) ની બે સેટિંગ્સ બંધ હોવી જરૂરી છે: `BlockPublicPolicy`, કારણ કે તે ચાલુ હોય ત્યારે S3 સાર્વજનિક બકેટ પૉલિસી ઉમેરવાના પ્રયાસોને નકારે છે, અને `RestrictPublicBuckets`, કારણ કે તે ચાલુ હોય ત્યારે સાર્વજનિક પૉલિસીવાળું બકેટ ફક્ત AWS સર્વિસ પ્રિન્સિપલ્સ અને તમારા એકાઉન્ટના અધિકૃત વપરાશકર્તાઓ જ વાંચી શકે છે. ACL ની સેટિંગ્સ, `BlockPublicAcls` અને `IgnorePublicAcls`, ચાલુ રહી શકે છે, કારણ કે આ સેટઅપ ACLs નો નહીં, પણ બકેટ પૉલિસીનો ઉપયોગ કરે છે. S3 બકેટ, એકાઉન્ટ અને સંસ્થાની સેટિંગ્સમાંથી સૌથી વધુ પ્રતિબંધિત સંયોજન લાગુ કરે છે, તેથી બકેટ મંજૂરી આપતું હોય તો પણ એકાઉન્ટ અથવા સંસ્થા સ્તરની સેટિંગ ઍક્સેસને રોકી શકે છે. સાર્વજનિક ઍક્સેસ ફક્ત એવા ઑબ્જેક્ટ્સ માટે જ આપો, જેને URL ધરાવતી કોઈપણ વ્યક્તિ ડાઉનલોડ કરી શકે તેવો તમારો હેતુ હોય.

<!--
Configure CORS so the Playground website can fetch those objects. The following
S3 CORS configuration allows `GET` and `HEAD` requests from
`https://playground.wordpress.net`:
-->

CORS ગોઠવો, જેથી પ્લેગ્રાઉન્ડ વેબસાઇટ તે ઑબ્જેક્ટ્સ મેળવી શકે. નીચેનું S3 CORS કન્ફિગરેશન `https://playground.wordpress.net` પરથી આવતી `GET` અને `HEAD` રિક્વેસ્ટને મંજૂરી આપે છે:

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

`AllowedOrigins` ફક્ત એ નિયંત્રિત કરે છે કે કઈ વેબસાઇટ્સ બ્રાઉઝરમાંથી ઑબ્જેક્ટ્સ વાંચી શકે છે. તે ઑબ્જેક્ટ્સને ખાનગી બનાવતું નથી: URL ધરાવતી કોઈપણ વ્યક્તિ હજી પણ `curl` જેવા બીજા ક્લાયન્ટ્સ વડે તેને ડાઉનલોડ કરી શકે છે. જો તમે તમારું પોતાનું પ્લેગ્રાઉન્ડ ઇન્સ્ટન્સ ચલાવતા હો, તો તે જે ઓરિજિન પરથી ચાલે છે તેને `AllowedOrigins` માં ઉમેરો. `AllowedOrigins: ["*"]` નો ઉપયોગ ફક્ત ત્યારે જ કરો, જ્યારે ઑબ્જેક્ટ્સ કોઈપણ વેબસાઇટ પરથી મેળવી શકાય તેવો હેતુ હોય. [બકેટ પૉલિસી](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteAccessPermissionsReqd.html) અને [CORS કન્ફિગરેશન](https://docs.aws.amazon.com/AmazonS3/latest/userguide/enabling-cors-examples.html) માટે Amazon S3 દસ્તાવેજ જુઓ.

<!-- Here is a Blueprint that installs a plugin ZIP hosted on S3: -->

S3 પર હોસ્ટ કરેલી પ્લગઇનની ZIP ઇન્સ્ટોલ કરતી બ્લુપ્રિન્ટ અહીં છે:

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

<!-- Use the same `url` resource shape with `installTheme` and `themeData`: -->

`installTheme` અને `themeData` સાથે પણ `url` સંસાધનના આ જ સ્વરૂપનો ઉપયોગ કરો:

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

<!--
For loading a Blueprint JSON file or Blueprint bundle from S3, pass the object
URL to `?blueprint-url=`:
-->

S3 પરથી બ્લુપ્રિન્ટ JSON ફાઇલ અથવા બ્લુપ્રિન્ટ બંડલ લોડ કરવા માટે, `?blueprint-url=` માં ઑબ્જેક્ટની URL આપો:

```text
https://playground.wordpress.net/?blueprint-url=https://BUCKET_NAME.s3.REGION.amazonaws.com/blueprints/example-blueprint.json
```

<!-- ### GitDirectoryReference -->

### GitDirectoryReference {#gitdirectoryreference}

<!-- The `GitDirectoryReference` resource is used to reference a directory inside a Git repository. This is useful when a plugin or theme lives in a subfolder of a repo, or when you want to install from a specific branch, tag, or commit. -->

`GitDirectoryReference` સંસાધનનો ઉપયોગ Git રિપોઝીટરીની અંદરની ડિરેક્ટરીનો સંદર્ભ આપવા માટે થાય છે. જ્યારે પ્લગઇન અથવા થીમ રિપોઝીટરીના સબફોલ્ડરમાં હોય, અથવા જ્યારે તમે ચોક્કસ બ્રાન્ચ, ટૅગ અથવા કમિટમાંથી ઇન્સ્ટોલ કરવા માંગતા હો, ત્યારે આ ઉપયોગી છે.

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

<!-- **Example:** -->

**ઉદાહરણ:**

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

<!-- **Notes:** -->

**નોંધ:**

<!--
- When using a branch or tag name for `ref`, you must specify `refType` (e.g. `"refType": "branch"`). Without it, only `HEAD` is reliably resolved.
- Playground automatically detects providers like GitHub and GitLab.
- Repository URLs may include or omit a trailing `.git` suffix. Extra trailing slashes are ignored.
- It handles CORS-proxied fetches and sparse checkouts, so you can use URLs that point to specific subdirectories or branches.
- This resource can be used with steps like [`installPlugin`](/blueprints/steps) and [`installTheme`](/blueprints/steps).
- Set `".git": true` to include a `.git` folder containing packfiles and refs so Git-aware tooling can detect the checkout. This currently mirrors a shallow clone of the selected ref.
- The folder name is derived from the URL by default (e.g. `https-github-com-WordPress-block-development-examples-HEAD-at-plugins-data-basics-59c8f8`). Use `options.targetFolderName` in the step to override it, as shown in the example above.
-->

- `ref` માટે બ્રાન્ચ અથવા ટૅગના નામનો ઉપયોગ કરતી વખતે, તમારે `refType` જણાવવું જરૂરી છે (દા.ત. `"refType": "branch"`). તેના વિના, ફક્ત `HEAD` જ વિશ્વસનીય રીતે ઓળખાય છે.
- પ્લેગ્રાઉન્ડ GitHub અને GitLab જેવા પ્રોવાઇડર્સને આપમેળે ઓળખે છે.
- રિપોઝીટરી URLs ના અંતે `.git` હોઈ પણ શકે અને ન પણ હોય. અંતે આવતા વધારાના સ્લેશને અવગણવામાં આવે છે.
- તે CORS પ્રોક્સી દ્વારા ફાઇલો મેળવવાનું અને સ્પાર્સ ચેકઆઉટ સંભાળે છે, તેથી તમે ચોક્કસ સબડિરેક્ટરીઓ અથવા બ્રાન્ચ તરફ નિર્દેશ કરતી URLs નો ઉપયોગ કરી શકો છો.
- આ સંસાધનનો ઉપયોગ [`installPlugin`](/blueprints/steps) અને [`installTheme`](/blueprints/steps) જેવા સ્ટેપ્સ સાથે કરી શકાય છે.
- પેકફાઇલ્સ અને રેફ્સ ધરાવતા `.git` ફોલ્ડરનો સમાવેશ કરવા માટે `".git": true` સેટ કરો, જેથી Git ને ઓળખતા ટૂલ્સ ચેકઆઉટને શોધી શકે. હાલમાં આ પસંદ કરેલા રેફના શેલો ક્લોન જેવું જ હોય છે.
- ફોલ્ડરનું નામ મૂળભૂત રીતે URL પરથી બને છે (દા.ત. `https-github-com-WordPress-block-development-examples-HEAD-at-plugins-data-basics-59c8f8`). તેને બદલવા માટે, ઉપરના ઉદાહરણમાં બતાવ્યા પ્રમાણે સ્ટેપમાં `options.targetFolderName` નો ઉપયોગ કરો.

<!-- ### CoreThemeReference -->

### CoreThemeReference {#corethemereference}

<!-- The _CoreThemeReference_ resource is used to reference WordPress core themes. The _CoreThemeReference_ resource is defined as follows: -->

_CoreThemeReference_ સંસાધનનો ઉપયોગ વર્ડપ્રેસ કોર થીમ્સનો સંદર્ભ આપવા માટે થાય છે. _CoreThemeReference_ સંસાધન આ રીતે વ્યાખ્યાયિત થયેલું છે:

```typescript
type CoreThemeReference = {
	resource: 'wordpress.org/themes';
	slug: string;
};
```

<!-- To use the _CoreThemeReference_ resource, you need to provide the slug of the theme. For example, to reference the "Twenty Twenty-One" theme, you can create a _CoreThemeReference_ as follows: -->

_CoreThemeReference_ સંસાધનનો ઉપયોગ કરવા માટે, તમારે થીમનું સ્લગ આપવું પડશે. ઉદાહરણ તરીકે, "Twenty Twenty-One" થીમનો સંદર્ભ આપવા માટે, તમે આ રીતે _CoreThemeReference_ બનાવી શકો છો:

```json
{
	"resource": "wordpress.org/themes",
	"slug": "twentytwentyone"
}
```

<!-- ### CorePluginReference -->

### CorePluginReference {#corepluginreference}

<!-- The _CorePluginReference_ resource is used to reference WordPress core plugins. The _CorePluginReference_ resource is defined as follows: -->

_CorePluginReference_ સંસાધનનો ઉપયોગ વર્ડપ્રેસ કોર પ્લગઇન્સનો સંદર્ભ આપવા માટે થાય છે. _CorePluginReference_ સંસાધન આ રીતે વ્યાખ્યાયિત થયેલું છે:

```typescript
type CorePluginReference = {
	resource: 'wordpress.org/plugins';
	slug: string;
};
```

<!-- To use the _CorePluginReference_ resource, you need to provide the slug of the plugin. For example, to reference the "Akismet" plugin, you can create a _CorePluginReference_ as follows: -->

_CorePluginReference_ સંસાધનનો ઉપયોગ કરવા માટે, તમારે પ્લગઇનનું સ્લગ આપવું પડશે. ઉદાહરણ તરીકે, "Akismet" પ્લગઇનનો સંદર્ભ આપવા માટે, તમે આ રીતે _CorePluginReference_ બનાવી શકો છો:

```json
{
	"resource": "wordpress.org/plugins",
	"slug": "akismet"
}
```

<!-- ### VFSReference -->

### VFSReference {#vfsreference}

<!-- The _VFSReference_ resource is used to reference files that are stored in a virtual file system (VFS). The VFS is a file system that is stored in memory and can be used to store files that are not part of the file system of the operating system. The _VFSReference_ resource is defined as follows: -->

_VFSReference_ સંસાધનનો ઉપયોગ વર્ચ્યુઅલ ફાઇલસિસ્ટમ (VFS) માં રહેલી ફાઇલોનો સંદર્ભ આપવા માટે થાય છે. VFS એ મેમરીમાં રહેતી ફાઇલસિસ્ટમ છે અને તેનો ઉપયોગ એવી ફાઇલો રાખવા માટે થઈ શકે છે, જે ઑપરેટિંગ સિસ્ટમની ફાઇલસિસ્ટમનો ભાગ નથી. _VFSReference_ સંસાધન આ રીતે વ્યાખ્યાયિત થયેલું છે:

```typescript
type VFSReference = {
	resource: 'vfs';
	path: string;
};
```

<!-- To use the _VFSReference_ resource, you need to provide the path to the file in the VFS. For example, to reference a file named "index.html" that is stored in the root of the VFS, you can create a _VFSReference_ as follows: -->

_VFSReference_ સંસાધનનો ઉપયોગ કરવા માટે, તમારે VFS માં ફાઇલનો પાથ આપવો પડશે. ઉદાહરણ તરીકે, VFS ના રૂટમાં રહેલી "index.html" નામની ફાઇલનો સંદર્ભ આપવા માટે, તમે આ રીતે _VFSReference_ બનાવી શકો છો:

```json
{
	"resource": "vfs",
	"path": "/index.html"
}
```

<!-- ### LiteralReference -->

### LiteralReference {#literalreference}

<!-- The _LiteralReference_ resource is used to reference files that are stored as literals in the code. The _LiteralReference_ resource is defined as follows: -->

_LiteralReference_ સંસાધનનો ઉપયોગ કોડમાં લિટરલ તરીકે રહેલી ફાઇલોનો સંદર્ભ આપવા માટે થાય છે. _LiteralReference_ સંસાધન આ રીતે વ્યાખ્યાયિત થયેલું છે:

```typescript
type LiteralReference = {
	resource: 'literal';
	name: string;
	contents: string | Uint8Array;
};
```

<!-- To use the _LiteralReference_ resource, you need to provide the name of the file and its contents. For example, to reference a file named "index.html" that contains the text "Hello, World!", you can create a _LiteralReference_ as follows: -->

_LiteralReference_ સંસાધનનો ઉપયોગ કરવા માટે, તમારે ફાઇલનું નામ અને તેની સામગ્રી આપવી પડશે. ઉદાહરણ તરીકે, "Hello, World!" લખાણ ધરાવતી "index.html" નામની ફાઇલનો સંદર્ભ આપવા માટે, તમે આ રીતે _LiteralReference_ બનાવી શકો છો:

```json
{
	"resource": "literal",
	"name": "index.html",
	"contents": "Hello, World!"
}
```

<!-- ### BundledReference -->

### BundledReference {#bundledreference}

<!-- The `BundledReference` resource is used to reference files that are bundled with the Blueprint itself. This is particularly useful for creating self-contained Blueprint bundles that include all necessary resources. The `BundledReference` resource is defined as follows: -->

`BundledReference` સંસાધનનો ઉપયોગ બ્લુપ્રિન્ટની સાથે જ બંડલ કરેલી ફાઇલોનો સંદર્ભ આપવા માટે થાય છે. બધા જરૂરી સંસાધનો ધરાવતા સ્વયં-સમાવિષ્ટ બ્લુપ્રિન્ટ બંડલ્સ બનાવવા માટે આ ખાસ કરીને ઉપયોગી છે. `BundledReference` સંસાધન આ રીતે વ્યાખ્યાયિત થયેલું છે:

```typescript
type BundledReference = {
	resource: 'bundled';
	path: string;
};
```

<!-- To use the `BundledReference` resource, you need to provide the relative path to the file within the bundle. For example, to reference a file named "plugin.php" that is bundled with the Blueprint, you can create a `BundledReference` as follows: -->

`BundledReference` સંસાધનનો ઉપયોગ કરવા માટે, તમારે બંડલની અંદર ફાઇલનો રિલેટિવ પાથ આપવો પડશે. ઉદાહરણ તરીકે, બ્લુપ્રિન્ટ સાથે બંડલ કરેલી "plugin.php" નામની ફાઇલનો સંદર્ભ આપવા માટે, તમે આ રીતે `BundledReference` બનાવી શકો છો:

```json
{
	"resource": "bundled",
	"path": "plugin.php"
}
```

<!-- Blueprint bundles can be distributed in various formats, including: -->

બ્લુપ્રિન્ટ બંડલ્સ વિવિધ ફોર્મેટમાં વહેંચી શકાય છે, જેમાં સામેલ છે:

<!--
- ZIP files with a top-level `blueprint.json` file
- Directories containing a `blueprint.json` file and related resources
- Remote URLs where the Blueprint and its resources are hosted together
-->

- ટોચના સ્તરની `blueprint.json` ફાઇલ ધરાવતી ZIP ફાઇલો
- `blueprint.json` ફાઇલ અને સંબંધિત સંસાધનો ધરાવતી ડિરેક્ટરીઓ
- રિમોટ URLs, જ્યાં બ્લુપ્રિન્ટ અને તેના સંસાધનો એકસાથે હોસ્ટ કરેલા હોય

<!-- For more information on Blueprint bundles, see the [Blueprint Bundles](/blueprints/bundles) documentation. -->

બ્લુપ્રિન્ટ બંડલ્સ વિશે વધુ માહિતી માટે, [બ્લુપ્રિન્ટ બંડલ્સ](/blueprints/bundles) દસ્તાવેજ જુઓ.
