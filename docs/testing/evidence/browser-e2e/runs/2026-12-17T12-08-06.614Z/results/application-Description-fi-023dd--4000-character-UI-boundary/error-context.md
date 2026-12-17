# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: application.spec.js >> Description field validation — authenticated catalogue workflows >> TC-DESC-003 — product description enforces the documented 4000-character UI boundary
- Location: e2e\application.spec.js:317:3

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator: getByLabel('Description')
Expected: "4000"
Error: strict mode violation: getByLabel('Description') resolved to 2 elements:
    1) <select required="">…</select> aka getByLabel('CategorySelect')
    2) <textarea maxlength="4000"></textarea> aka getByRole('textbox', { name: 'Description' })

Call log:
  - Expect "toHaveAttribute" getByLabel('Description') with timeout 5000ms
  - waiting for getByLabel('Description')

```

# Page snapshot

```yaml
- generic [ref=f1e3]:
  - complementary [ref=f1e4]:
    - generic [ref=f1e5]:
      - img "Poshinki Inventory System logo" [ref=f1e7]
      - generic [ref=f1e8]:
        - generic [ref=f1e9]: Poshinki Inventory System
        - generic [ref=f1e10]: RESTAURANT IMS
      - generic [ref=f1e11]: SYSTEM ADMINISTRATOR
    - navigation "Main navigation" [ref=f1e12]:
      - link "Dashboard" [ref=f1e13] [cursor=pointer]:
        - /url: /
      - link "Products" [ref=f1e20] [cursor=pointer]:
        - /url: ""
      - link "Categories" [ref=f1e26] [cursor=pointer]:
        - /url: /categories
      - link "Stock Operations" [ref=f1e32] [cursor=pointer]:
        - /url: /stock
      - link "Stock Movements" [ref=f1e37] [cursor=pointer]:
        - /url: /movements
      - link "Branches" [ref=f1e41] [cursor=pointer]:
        - /url: /branches
      - link "Reports" [ref=f1e46] [cursor=pointer]:
        - /url: /reports
      - link "Notifications" [ref=f1e50] [cursor=pointer]:
        - /url: /notifications
      - link "User Management" [ref=f1e55] [cursor=pointer]:
        - /url: /users
    - generic [ref=f1e62]:
      - generic [ref=f1e63]:
        - link "O Omar SYSTEM ADMINISTRATOR · Edit profile" [ref=f1e64] [cursor=pointer]:
          - /url: /profile
          - generic [ref=f1e65]: O
          - generic [ref=f1e66]:
            - generic [ref=f1e67]: Omar
            - generic [ref=f1e68]: SYSTEM ADMINISTRATOR · Edit profile
        - button "Sign out" [ref=f1e69] [cursor=pointer]
      - button "Collapse navigation" [ref=f1e73] [cursor=pointer]
  - generic [ref=f1e77]:
    - banner [ref=f1e78]:
      - generic [ref=f1e79]:
        - generic [ref=f1e80]: Console
        - generic [ref=f1e83]: Products
      - generic "Branch scope" [ref=f1e84]:
        - combobox "Active branch" [ref=f1e88]:
          - option "Choose branch"
          - option "Alexandria Seaside · ALX-01" [selected]
          - option "Cairo Downtown · CAI-01"
          - option "Giza Kitchen · GIZ-01"
      - generic [ref=f1e89]:
        - textbox "K" [ref=f1e93]:
          - /placeholder: Quick search…
        - generic [ref=f1e94]: K
      - button "Quick-start walkthrough" [ref=f1e97] [cursor=pointer]
      - link "O Omar Profile & password" [ref=f1e101] [cursor=pointer]:
        - /url: /profile
        - generic [ref=f1e102]: O
        - generic [ref=f1e103]:
          - generic [ref=f1e104]: Omar
          - generic [ref=f1e105]: Profile & password
      - button "Sign out" [ref=f1e106] [cursor=pointer]
    - main [ref=f1e110]:
      - generic [ref=f1e111]:
        - generic [ref=f1e112]:
          - generic [ref=f1e113]: CATALOGUE
          - heading "Products" [level=1] [ref=f1e114]
          - paragraph [ref=f1e115]: Maintain shared product details, unit prices, and per-branch low-stock thresholds.
        - button "Add product" [active] [ref=f1e117] [cursor=pointer]
      - generic [ref=f1e119]:
        - generic [ref=f1e120]:
          - textbox "Search products" [ref=f1e125]:
            - /placeholder: Search by product or SKU…
          - generic [ref=f1e126]:
            - button "All" [ref=f1e127] [cursor=pointer]
            - button "Low / Out" [ref=f1e128] [cursor=pointer]
            - button "Out of stock" [ref=f1e129] [cursor=pointer]
            - button "In stock" [ref=f1e130] [cursor=pointer]
          - generic [ref=f1e131]: 44 of 44 products
        - table [ref=f1e133]:
          - rowgroup [ref=f1e134]:
            - row [ref=f1e135]:
              - columnheader "PRODUCT" [ref=f1e136]
              - columnheader "SKU" [ref=f1e137]
              - columnheader "CATEGORY" [ref=f1e138]
              - columnheader "ON HAND" [ref=f1e139]
              - columnheader "LOW-STOCK MIN" [ref=f1e140]
              - columnheader "UNIT PRICE" [ref=f1e141]
              - columnheader "STOCK" [ref=f1e142]
              - columnheader "AVAILABILITY" [ref=f1e143]
              - columnheader "ACTION" [ref=f1e144]
          - rowgroup [ref=f1e145]:
            - row [ref=f1e146]:
              - cell [ref=f1e147]:
                - link "All-Purpose Flour All-Purpose Flour restaurant stock item" [ref=f1e148] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000021
                  - generic [ref=f1e149]: All-Purpose Flour
                  - generic [ref=f1e150]: All-Purpose Flour restaurant stock item
              - cell "DRY-002" [ref=f1e151]
              - cell "Dry Goods" [ref=f1e152]
              - cell "0" [ref=f1e153]
              - cell "8" [ref=f1e154]
              - cell "$37.00" [ref=f1e155]
              - cell "Out of stock" [ref=f1e156]
              - cell "Active" [ref=f1e159]
              - cell [ref=f1e162]:
                - button "Edit" [ref=f1e163] [cursor=pointer]
            - row [ref=f1e164]:
              - cell [ref=f1e165]:
                - link "Beef Tenderloin Beef Tenderloin restaurant stock item" [ref=f1e166] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000009
                  - generic [ref=f1e167]: Beef Tenderloin
                  - generic [ref=f1e168]: Beef Tenderloin restaurant stock item
              - cell "MPT-004" [ref=f1e169]
              - cell "Meat & Poultry" [ref=f1e170]
              - cell "0" [ref=f1e171]
              - cell "8" [ref=f1e172]
              - cell "$610.00" [ref=f1e173]
              - cell "Out of stock" [ref=f1e174]
              - cell "Active" [ref=f1e177]
              - cell [ref=f1e180]:
                - button "Edit" [ref=f1e181] [cursor=pointer]
            - row [ref=f1e182]:
              - cell [ref=f1e183]:
                - link "Black Pepper Black Pepper restaurant stock item" [ref=f1e184] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000027
                  - generic [ref=f1e185]: Black Pepper
                  - generic [ref=f1e186]: Black Pepper restaurant stock item
              - cell "SPC-003" [ref=f1e187]
              - cell "Spices & Seasonings" [ref=f1e188]
              - cell "0" [ref=f1e189]
              - cell "8" [ref=f1e190]
              - cell "$210.00" [ref=f1e191]
              - cell "Out of stock" [ref=f1e192]
              - cell "Active" [ref=f1e195]
              - cell [ref=f1e198]:
                - button "Edit" [ref=f1e199] [cursor=pointer]
            - row [ref=f1e200]:
              - cell [ref=f1e201]:
                - link "Burger Buns Burger Buns restaurant stock item" [ref=f1e202] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000041
                  - generic [ref=f1e203]: Burger Buns
                  - generic [ref=f1e204]: Burger Buns restaurant stock item
              - cell "BAK-001" [ref=f1e205]
              - cell "Bakery" [ref=f1e206]
              - cell "6" [ref=f1e207]
              - cell "12" [ref=f1e208]
              - cell "$5.50" [ref=f1e209]
              - cell "Low stock" [ref=f1e210]
              - cell "Active" [ref=f1e213]
              - cell [ref=f1e216]:
                - button "Edit" [ref=f1e217] [cursor=pointer]
            - row [ref=f1e218]:
              - cell [ref=f1e219]:
                - link "Butter Butter restaurant stock item" [ref=f1e220] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000017
                  - generic [ref=f1e221]: Butter
                  - generic [ref=f1e222]: Butter restaurant stock item
              - cell "DAI-003" [ref=f1e223]
              - cell "Dairy & Eggs" [ref=f1e224]
              - cell "6" [ref=f1e225]
              - cell "12" [ref=f1e226]
              - cell "$165.00" [ref=f1e227]
              - cell "Low stock" [ref=f1e228]
              - cell "Active" [ref=f1e231]
              - cell [ref=f1e234]:
                - button "Edit" [ref=f1e235] [cursor=pointer]
            - row [ref=f1e236]:
              - cell [ref=f1e237]:
                - link "Calamari Calamari restaurant stock item" [ref=f1e238] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000013
                  - generic [ref=f1e239]: Calamari
                  - generic [ref=f1e240]: Calamari restaurant stock item
              - cell "SEA-003" [ref=f1e241]
              - cell "Seafood" [ref=f1e242]
              - cell "30" [ref=f1e243]
              - cell "15" [ref=f1e244]
              - cell "$290.00" [ref=f1e245]
              - cell "In stock" [ref=f1e246]
              - cell "Active" [ref=f1e249]
              - cell [ref=f1e252]:
                - button "Edit" [ref=f1e253] [cursor=pointer]
            - row [ref=f1e254]:
              - cell [ref=f1e255]:
                - link "Chicken Breast Chicken Breast restaurant stock item" [ref=f1e256] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000006
                  - generic [ref=f1e257]: Chicken Breast
                  - generic [ref=f1e258]: Chicken Breast restaurant stock item
              - cell "MPT-001" [ref=f1e259]
              - cell "Meat & Poultry" [ref=f1e260]
              - cell "15" [ref=f1e261]
              - cell "6" [ref=f1e262]
              - cell "$195.00" [ref=f1e263]
              - cell "In stock" [ref=f1e264]
              - cell "Active" [ref=f1e267]
              - cell [ref=f1e270]:
                - button "Edit" [ref=f1e271] [cursor=pointer]
            - row [ref=f1e272]:
              - cell [ref=f1e273]:
                - link "Chickpeas Chickpeas restaurant stock item" [ref=f1e274] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000023
                  - generic [ref=f1e275]: Chickpeas
                  - generic [ref=f1e276]: Chickpeas restaurant stock item
              - cell "DRY-004" [ref=f1e277]
              - cell "Dry Goods" [ref=f1e278]
              - cell "6" [ref=f1e279]
              - cell "12" [ref=f1e280]
              - cell "$72.00" [ref=f1e281]
              - cell "Low stock" [ref=f1e282]
              - cell "Active" [ref=f1e285]
              - cell [ref=f1e288]:
                - button "Edit" [ref=f1e289] [cursor=pointer]
            - row [ref=f1e290]:
              - cell [ref=f1e291]:
                - link "Coffee Beans Coffee Beans restaurant stock item" [ref=f1e292] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000032
                  - generic [ref=f1e293]: Coffee Beans
                  - generic [ref=f1e294]: Coffee Beans restaurant stock item
              - cell "BEV-004" [ref=f1e295]
              - cell "Beverages" [ref=f1e296]
              - cell "55" [ref=f1e297]
              - cell "10" [ref=f1e298]
              - cell "$460.00" [ref=f1e299]
              - cell "In stock" [ref=f1e300]
              - cell "Active" [ref=f1e303]
              - cell [ref=f1e306]:
                - button "Edit" [ref=f1e307] [cursor=pointer]
            - row [ref=f1e308]:
              - cell [ref=f1e309]:
                - link "Cola Syrup Cola Syrup restaurant stock item" [ref=f1e310] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000031
                  - generic [ref=f1e311]: Cola Syrup
                  - generic [ref=f1e312]: Cola Syrup restaurant stock item
              - cell "BEV-003" [ref=f1e313]
              - cell "Beverages" [ref=f1e314]
              - cell "30" [ref=f1e315]
              - cell "15" [ref=f1e316]
              - cell "$290.00" [ref=f1e317]
              - cell "In stock" [ref=f1e318]
              - cell "Active" [ref=f1e321]
              - cell [ref=f1e324]:
                - button "Edit" [ref=f1e325] [cursor=pointer]
            - row [ref=f1e326]:
              - cell [ref=f1e327]:
                - link "Cooking Cream Cooking Cream restaurant stock item" [ref=f1e328] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000019
                  - generic [ref=f1e329]: Cooking Cream
                  - generic [ref=f1e330]: Cooking Cream restaurant stock item
              - cell "DAI-005" [ref=f1e331]
              - cell "Dairy & Eggs" [ref=f1e332]
              - cell "30" [ref=f1e333]
              - cell "15" [ref=f1e334]
              - cell "$110.00" [ref=f1e335]
              - cell "In stock" [ref=f1e336]
              - cell "Active" [ref=f1e339]
              - cell [ref=f1e342]:
                - button "Edit" [ref=f1e343] [cursor=pointer]
            - row [ref=f1e344]:
              - cell [ref=f1e345]:
                - link "Croissants Croissants restaurant stock item" [ref=f1e346] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000044
                  - generic [ref=f1e347]: Croissants
                  - generic [ref=f1e348]: Croissants restaurant stock item
              - cell "BAK-004" [ref=f1e349]
              - cell "Bakery" [ref=f1e350]
              - cell "55" [ref=f1e351]
              - cell "10" [ref=f1e352]
              - cell "$8.75" [ref=f1e353]
              - cell "In stock" [ref=f1e354]
              - cell "Active" [ref=f1e357]
              - cell [ref=f1e360]:
                - button "Edit" [ref=f1e361] [cursor=pointer]
            - row [ref=f1e362]:
              - cell [ref=f1e363]:
                - link "Dish Soap Dish Soap restaurant stock item" [ref=f1e364] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000037
                  - generic [ref=f1e365]: Dish Soap
                  - generic [ref=f1e366]: Dish Soap restaurant stock item
              - cell "CLN-001" [ref=f1e367]
              - cell "Cleaning Supplies" [ref=f1e368]
              - cell "30" [ref=f1e369]
              - cell "15" [ref=f1e370]
              - cell "$78.00" [ref=f1e371]
              - cell "In stock" [ref=f1e372]
              - cell "Active" [ref=f1e375]
              - cell [ref=f1e378]:
                - button "Edit" [ref=f1e379] [cursor=pointer]
            - row [ref=f1e380]:
              - cell [ref=f1e381]:
                - link "Food Wrap Food Wrap restaurant stock item" [ref=f1e382] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000036
                  - generic [ref=f1e383]: Food Wrap
                  - generic [ref=f1e384]: Food Wrap restaurant stock item
              - cell "PKG-004" [ref=f1e385]
              - cell "Packaging" [ref=f1e386]
              - cell "15" [ref=f1e387]
              - cell "6" [ref=f1e388]
              - cell "$95.00" [ref=f1e389]
              - cell "In stock" [ref=f1e390]
              - cell "Active" [ref=f1e393]
              - cell [ref=f1e396]:
                - button "Edit" [ref=f1e397] [cursor=pointer]
            - row [ref=f1e398]:
              - cell [ref=f1e399]:
                - link "Fresh Parsley Fresh Parsley restaurant stock item" [ref=f1e400] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000005
                  - generic [ref=f1e401]: Fresh Parsley
                  - generic [ref=f1e402]: Fresh Parsley restaurant stock item
              - cell "PRD-005" [ref=f1e403]
              - cell "Produce" [ref=f1e404]
              - cell "6" [ref=f1e405]
              - cell "12" [ref=f1e406]
              - cell "$12.00" [ref=f1e407]
              - cell "Low stock" [ref=f1e408]
              - cell "Active" [ref=f1e411]
              - cell [ref=f1e414]:
                - button "Edit" [ref=f1e415] [cursor=pointer]
            - row [ref=f1e416]:
              - cell [ref=f1e417]:
                - link "Ground Beef Ground Beef restaurant stock item" [ref=f1e418] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000008
                  - generic [ref=f1e419]: Ground Beef
                  - generic [ref=f1e420]: Ground Beef restaurant stock item
              - cell "MPT-003" [ref=f1e421]
              - cell "Meat & Poultry" [ref=f1e422]
              - cell "55" [ref=f1e423]
              - cell "10" [ref=f1e424]
              - cell "$330.00" [ref=f1e425]
              - cell "In stock" [ref=f1e426]
              - cell "Active" [ref=f1e429]
              - cell [ref=f1e432]:
                - button "Edit" [ref=f1e433] [cursor=pointer]
            - row [ref=f1e434]:
              - cell [ref=f1e435]:
                - link "Ground Cumin Ground Cumin restaurant stock item" [ref=f1e436] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000025
                  - generic [ref=f1e437]: Ground Cumin
                  - generic [ref=f1e438]: Ground Cumin restaurant stock item
              - cell "SPC-001" [ref=f1e439]
              - cell "Spices & Seasonings" [ref=f1e440]
              - cell "30" [ref=f1e441]
              - cell "15" [ref=f1e442]
              - cell "$150.00" [ref=f1e443]
              - cell "In stock" [ref=f1e444]
              - cell "Active" [ref=f1e447]
              - cell [ref=f1e450]:
                - button "Edit" [ref=f1e451] [cursor=pointer]
            - row [ref=f1e452]:
              - cell [ref=f1e453]:
                - link "Jasmine Rice Jasmine Rice restaurant stock item" [ref=f1e454] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000020
                  - generic [ref=f1e455]: Jasmine Rice
                  - generic [ref=f1e456]: Jasmine Rice restaurant stock item
              - cell "DRY-001" [ref=f1e457]
              - cell "Dry Goods" [ref=f1e458]
              - cell "55" [ref=f1e459]
              - cell "10" [ref=f1e460]
              - cell "$68.00" [ref=f1e461]
              - cell "In stock" [ref=f1e462]
              - cell "Active" [ref=f1e465]
              - cell [ref=f1e468]:
                - button "Edit" [ref=f1e469] [cursor=pointer]
            - row [ref=f1e470]:
              - cell [ref=f1e471]:
                - link "Large Eggs Large Eggs restaurant stock item" [ref=f1e472] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000018
                  - generic [ref=f1e473]: Large Eggs
                  - generic [ref=f1e474]: Large Eggs restaurant stock item
              - cell "DAI-004" [ref=f1e475]
              - cell "Dairy & Eggs" [ref=f1e476]
              - cell "15" [ref=f1e477]
              - cell "6" [ref=f1e478]
              - cell "$95.00" [ref=f1e479]
              - cell "In stock" [ref=f1e480]
              - cell "Active" [ref=f1e483]
              - cell [ref=f1e486]:
                - button "Edit" [ref=f1e487] [cursor=pointer]
            - row [ref=f1e488]:
              - cell [ref=f1e489]:
                - link "Mozzarella Cheese Mozzarella Cheese restaurant stock item" [ref=f1e490] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000016
                  - generic [ref=f1e491]: Mozzarella Cheese
                  - generic [ref=f1e492]: Mozzarella Cheese restaurant stock item
              - cell "DAI-002" [ref=f1e493]
              - cell "Dairy & Eggs" [ref=f1e494]
              - cell "3" [ref=f1e495]
              - cell "10" [ref=f1e496]
              - cell "$185.00" [ref=f1e497]
              - cell "Low stock" [ref=f1e498]
              - cell "Active" [ref=f1e501]
              - cell [ref=f1e504]:
                - button "Edit" [ref=f1e505] [cursor=pointer]
            - row [ref=f1e506]:
              - cell [ref=f1e507]:
                - link "Nitrile Gloves Nitrile Gloves restaurant stock item" [ref=f1e508] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000040
                  - generic [ref=f1e509]: Nitrile Gloves
                  - generic [ref=f1e510]: Nitrile Gloves restaurant stock item
              - cell "CLN-004" [ref=f1e511]
              - cell "Cleaning Supplies" [ref=f1e512]
              - cell "3" [ref=f1e513]
              - cell "10" [ref=f1e514]
              - cell "$145.00" [ref=f1e515]
              - cell "Low stock" [ref=f1e516]
              - cell "Active" [ref=f1e519]
              - cell [ref=f1e522]:
                - button "Edit" [ref=f1e523] [cursor=pointer]
            - row [ref=f1e524]:
              - cell [ref=f1e525]:
                - link "Olive Oil Olive Oil restaurant stock item" [ref=f1e526] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000024
                  - generic [ref=f1e527]: Olive Oil
                  - generic [ref=f1e528]: Olive Oil restaurant stock item
              - cell "DRY-005" [ref=f1e529]
              - cell "Dry Goods" [ref=f1e530]
              - cell "15" [ref=f1e531]
              - cell "6" [ref=f1e532]
              - cell "$240.00" [ref=f1e533]
              - cell "In stock" [ref=f1e534]
              - cell "Active" [ref=f1e537]
              - cell [ref=f1e540]:
                - button "Edit" [ref=f1e541] [cursor=pointer]
            - row [ref=f1e542]:
              - cell [ref=f1e543]:
                - link "Orange Juice Orange Juice restaurant stock item" [ref=f1e544] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000030
                  - generic [ref=f1e545]: Orange Juice
                  - generic [ref=f1e546]: Orange Juice restaurant stock item
              - cell "BEV-002" [ref=f1e547]
              - cell "Beverages" [ref=f1e548]
              - cell "15" [ref=f1e549]
              - cell "6" [ref=f1e550]
              - cell "$65.00" [ref=f1e551]
              - cell "In stock" [ref=f1e552]
              - cell "Active" [ref=f1e555]
              - cell [ref=f1e558]:
                - button "Edit" [ref=f1e559] [cursor=pointer]
            - row [ref=f1e560]:
              - cell [ref=f1e561]:
                - link "Paper Bags Paper Bags restaurant stock item" [ref=f1e562] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000035
                  - generic [ref=f1e563]: Paper Bags
                  - generic [ref=f1e564]: Paper Bags restaurant stock item
              - cell "PKG-003" [ref=f1e565]
              - cell "Packaging" [ref=f1e566]
              - cell "6" [ref=f1e567]
              - cell "12" [ref=f1e568]
              - cell "$2.10" [ref=f1e569]
              - cell "Low stock" [ref=f1e570]
              - cell "Active" [ref=f1e573]
              - cell [ref=f1e576]:
                - button "Edit" [ref=f1e577] [cursor=pointer]
            - row [ref=f1e578]:
              - cell [ref=f1e579]:
                - link "Paper Cups Paper Cups restaurant stock item" [ref=f1e580] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000034
                  - generic [ref=f1e581]: Paper Cups
                  - generic [ref=f1e582]: Paper Cups restaurant stock item
              - cell "PKG-002" [ref=f1e583]
              - cell "Packaging" [ref=f1e584]
              - cell "3" [ref=f1e585]
              - cell "10" [ref=f1e586]
              - cell "$1.45" [ref=f1e587]
              - cell "Low stock" [ref=f1e588]
              - cell "Active" [ref=f1e591]
              - cell [ref=f1e594]:
                - button "Edit" [ref=f1e595] [cursor=pointer]
            - row [ref=f1e596]:
              - cell [ref=f1e597]:
                - link "Penne Pasta Penne Pasta restaurant stock item" [ref=f1e598] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000022
                  - generic [ref=f1e599]: Penne Pasta
                  - generic [ref=f1e600]: Penne Pasta restaurant stock item
              - cell "DRY-003" [ref=f1e601]
              - cell "Dry Goods" [ref=f1e602]
              - cell "3" [ref=f1e603]
              - cell "10" [ref=f1e604]
              - cell "$54.00" [ref=f1e605]
              - cell "Low stock" [ref=f1e606]
              - cell "Active" [ref=f1e609]
              - cell [ref=f1e612]:
                - button "Edit" [ref=f1e613] [cursor=pointer]
            - row [ref=f1e614]:
              - cell [ref=f1e615]:
                - link "Pita Bread Pita Bread restaurant stock item" [ref=f1e616] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000043
                  - generic [ref=f1e617]: Pita Bread
                  - generic [ref=f1e618]: Pita Bread restaurant stock item
              - cell "BAK-003" [ref=f1e619]
              - cell "Bakery" [ref=f1e620]
              - cell "30" [ref=f1e621]
              - cell "15" [ref=f1e622]
              - cell "$3.25" [ref=f1e623]
              - cell "In stock" [ref=f1e624]
              - cell "Active" [ref=f1e627]
              - cell [ref=f1e630]:
                - button "Edit" [ref=f1e631] [cursor=pointer]
            - row [ref=f1e632]:
              - cell [ref=f1e633]:
                - link "Potatoes Potatoes restaurant stock item" [ref=f1e634] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000003
                  - generic [ref=f1e635]: Potatoes
                  - generic [ref=f1e636]: Potatoes restaurant stock item
              - cell "PRD-003" [ref=f1e637]
              - cell "Produce" [ref=f1e638]
              - cell "0" [ref=f1e639]
              - cell "8" [ref=f1e640]
              - cell "$19.75" [ref=f1e641]
              - cell "Out of stock" [ref=f1e642]
              - cell "Active" [ref=f1e645]
              - cell [ref=f1e648]:
                - button "Edit" [ref=f1e649] [cursor=pointer]
            - row [ref=f1e650]:
              - cell [ref=f1e651]:
                - link "Red Onions Red Onions restaurant stock item" [ref=f1e652] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000002
                  - generic [ref=f1e653]: Red Onions
                  - generic [ref=f1e654]: Red Onions restaurant stock item
              - cell "PRD-002" [ref=f1e655]
              - cell "Produce" [ref=f1e656]
              - cell "55" [ref=f1e657]
              - cell "10" [ref=f1e658]
              - cell "$24.00" [ref=f1e659]
              - cell "In stock" [ref=f1e660]
              - cell "Active" [ref=f1e663]
              - cell [ref=f1e666]:
                - button "Edit" [ref=f1e667] [cursor=pointer]
            - row [ref=f1e668]:
              - cell [ref=f1e669]:
                - link "Romaine Lettuce Romaine Lettuce restaurant stock item" [ref=f1e670] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000004
                  - generic [ref=f1e671]: Romaine Lettuce
                  - generic [ref=f1e672]: Romaine Lettuce restaurant stock item
              - cell "PRD-004" [ref=f1e673]
              - cell "Produce" [ref=f1e674]
              - cell "3" [ref=f1e675]
              - cell "10" [ref=f1e676]
              - cell "$35.00" [ref=f1e677]
              - cell "Low stock" [ref=f1e678]
              - cell "Active" [ref=f1e681]
              - cell [ref=f1e684]:
                - button "Edit" [ref=f1e685] [cursor=pointer]
            - row [ref=f1e686]:
              - cell [ref=f1e687]:
                - link "Salmon Fillet Salmon Fillet restaurant stock item" [ref=f1e688] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000014
                  - generic [ref=f1e689]: Salmon Fillet
                  - generic [ref=f1e690]: Salmon Fillet restaurant stock item
              - cell "SEA-004" [ref=f1e691]
              - cell "Seafood" [ref=f1e692]
              - cell "55" [ref=f1e693]
              - cell "10" [ref=f1e694]
              - cell "$520.00" [ref=f1e695]
              - cell "In stock" [ref=f1e696]
              - cell "Active" [ref=f1e699]
              - cell [ref=f1e702]:
                - button "Edit" [ref=f1e703] [cursor=pointer]
            - row [ref=f1e704]:
              - cell [ref=f1e705]:
                - link "Sanitizer Sanitizer restaurant stock item" [ref=f1e706] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000038
                  - generic [ref=f1e707]: Sanitizer
                  - generic [ref=f1e708]: Sanitizer restaurant stock item
              - cell "CLN-002" [ref=f1e709]
              - cell "Cleaning Supplies" [ref=f1e710]
              - cell "55" [ref=f1e711]
              - cell "10" [ref=f1e712]
              - cell "$125.00" [ref=f1e713]
              - cell "In stock" [ref=f1e714]
              - cell "Active" [ref=f1e717]
              - cell [ref=f1e720]:
                - button "Edit" [ref=f1e721] [cursor=pointer]
            - row [ref=f1e722]:
              - cell [ref=f1e723]:
                - link "Sea Bass Fillet Sea Bass Fillet restaurant stock item" [ref=f1e724] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000011
                  - generic [ref=f1e725]: Sea Bass Fillet
                  - generic [ref=f1e726]: Sea Bass Fillet restaurant stock item
              - cell "SEA-001" [ref=f1e727]
              - cell "Seafood" [ref=f1e728]
              - cell "6" [ref=f1e729]
              - cell "12" [ref=f1e730]
              - cell "$420.00" [ref=f1e731]
              - cell "Low stock" [ref=f1e732]
              - cell "Active" [ref=f1e735]
              - cell [ref=f1e738]:
                - button "Edit" [ref=f1e739] [cursor=pointer]
            - row [ref=f1e740]:
              - cell [ref=f1e741]:
                - link "Sea Salt Sea Salt restaurant stock item" [ref=f1e742] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000028
                  - generic [ref=f1e743]: Sea Salt
                  - generic [ref=f1e744]: Sea Salt restaurant stock item
              - cell "SPC-004" [ref=f1e745]
              - cell "Spices & Seasonings" [ref=f1e746]
              - cell "3" [ref=f1e747]
              - cell "10" [ref=f1e748]
              - cell "$32.00" [ref=f1e749]
              - cell "Low stock" [ref=f1e750]
              - cell "Active" [ref=f1e753]
              - cell [ref=f1e756]:
                - button "Edit" [ref=f1e757] [cursor=pointer]
            - row [ref=f1e758]:
              - cell [ref=f1e759]:
                - link "Shrimp Shrimp restaurant stock item" [ref=f1e760] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000012
                  - generic [ref=f1e761]: Shrimp
                  - generic [ref=f1e762]: Shrimp restaurant stock item
              - cell "SEA-002" [ref=f1e763]
              - cell "Seafood" [ref=f1e764]
              - cell "15" [ref=f1e765]
              - cell "6" [ref=f1e766]
              - cell "$375.00" [ref=f1e767]
              - cell "In stock" [ref=f1e768]
              - cell "Active" [ref=f1e771]
              - cell [ref=f1e774]:
                - button "Edit" [ref=f1e775] [cursor=pointer]
            - row [ref=f1e776]:
              - cell [ref=f1e777]:
                - link "Smoked Paprika Smoked Paprika restaurant stock item" [ref=f1e778] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000026
                  - generic [ref=f1e779]: Smoked Paprika
                  - generic [ref=f1e780]: Smoked Paprika restaurant stock item
              - cell "SPC-002" [ref=f1e781]
              - cell "Spices & Seasonings" [ref=f1e782]
              - cell "55" [ref=f1e783]
              - cell "10" [ref=f1e784]
              - cell "$178.00" [ref=f1e785]
              - cell "In stock" [ref=f1e786]
              - cell "Active" [ref=f1e789]
              - cell [ref=f1e792]:
                - button "Edit" [ref=f1e793] [cursor=pointer]
            - row [ref=f1e794]:
              - cell [ref=f1e795]:
                - link "Sourdough Loaf Sourdough Loaf restaurant stock item" [ref=f1e796] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000042
                  - generic [ref=f1e797]: Sourdough Loaf
                  - generic [ref=f1e798]: Sourdough Loaf restaurant stock item
              - cell "BAK-002" [ref=f1e799]
              - cell "Bakery" [ref=f1e800]
              - cell "15" [ref=f1e801]
              - cell "6" [ref=f1e802]
              - cell "$55.00" [ref=f1e803]
              - cell "In stock" [ref=f1e804]
              - cell "Active" [ref=f1e807]
              - cell [ref=f1e810]:
                - button "Edit" [ref=f1e811] [cursor=pointer]
            - row [ref=f1e812]:
              - cell [ref=f1e813]:
                - link "Sparkling Water Sparkling Water restaurant stock item" [ref=f1e814] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000029
                  - generic [ref=f1e815]: Sparkling Water
                  - generic [ref=f1e816]: Sparkling Water restaurant stock item
              - cell "BEV-001" [ref=f1e817]
              - cell "Beverages" [ref=f1e818]
              - cell "6" [ref=f1e819]
              - cell "12" [ref=f1e820]
              - cell "$18.00" [ref=f1e821]
              - cell "Low stock" [ref=f1e822]
              - cell "Active" [ref=f1e825]
              - cell [ref=f1e828]:
                - button "Edit" [ref=f1e829] [cursor=pointer]
            - row [ref=f1e830]:
              - cell [ref=f1e831]:
                - link "Surface Cleaner Surface Cleaner restaurant stock item" [ref=f1e832] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000039
                  - generic [ref=f1e833]: Surface Cleaner
                  - generic [ref=f1e834]: Surface Cleaner restaurant stock item
              - cell "CLN-003" [ref=f1e835]
              - cell "Cleaning Supplies" [ref=f1e836]
              - cell "0" [ref=f1e837]
              - cell "8" [ref=f1e838]
              - cell "$86.00" [ref=f1e839]
              - cell "Out of stock" [ref=f1e840]
              - cell "Active" [ref=f1e843]
              - cell [ref=f1e846]:
                - button "Edit" [ref=f1e847] [cursor=pointer]
            - row [ref=f1e848]:
              - cell [ref=f1e849]:
                - link "Takeaway Containers Takeaway Containers restaurant stock item" [ref=f1e850] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000033
                  - generic [ref=f1e851]: Takeaway Containers
                  - generic [ref=f1e852]: Takeaway Containers restaurant stock item
              - cell "PKG-001" [ref=f1e853]
              - cell "Packaging" [ref=f1e854]
              - cell "0" [ref=f1e855]
              - cell "8" [ref=f1e856]
              - cell "$3.80" [ref=f1e857]
              - cell "Out of stock" [ref=f1e858]
              - cell "Active" [ref=f1e861]
              - cell [ref=f1e864]:
                - button "Edit" [ref=f1e865] [cursor=pointer]
            - row [ref=f1e866]:
              - cell [ref=f1e867]:
                - link "Tomatoes Tomatoes restaurant stock item" [ref=f1e868] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000001
                  - generic [ref=f1e869]: Tomatoes
                  - generic [ref=f1e870]: Tomatoes restaurant stock item
              - cell "PRD-001" [ref=f1e871]
              - cell "Produce" [ref=f1e872]
              - cell "30" [ref=f1e873]
              - cell "15" [ref=f1e874]
              - cell "$28.50" [ref=f1e875]
              - cell "In stock" [ref=f1e876]
              - cell "Active" [ref=f1e879]
              - cell [ref=f1e882]:
                - button "Edit" [ref=f1e883] [cursor=pointer]
            - row [ref=f1e884]:
              - cell [ref=f1e885]:
                - link "Turkey Breast Turkey Breast restaurant stock item" [ref=f1e886] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000010
                  - generic [ref=f1e887]: Turkey Breast
                  - generic [ref=f1e888]: Turkey Breast restaurant stock item
              - cell "MPT-005" [ref=f1e889]
              - cell "Meat & Poultry" [ref=f1e890]
              - cell "3" [ref=f1e891]
              - cell "10" [ref=f1e892]
              - cell "$265.00" [ref=f1e893]
              - cell "Low stock" [ref=f1e894]
              - cell "Active" [ref=f1e897]
              - cell [ref=f1e900]:
                - button "Edit" [ref=f1e901] [cursor=pointer]
            - row [ref=f1e902]:
              - cell [ref=f1e903]:
                - link "Whole Chicken Whole Chicken restaurant stock item" [ref=f1e904] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000007
                  - generic [ref=f1e905]: Whole Chicken
                  - generic [ref=f1e906]: Whole Chicken restaurant stock item
              - cell "MPT-002" [ref=f1e907]
              - cell "Meat & Poultry" [ref=f1e908]
              - cell "30" [ref=f1e909]
              - cell "15" [ref=f1e910]
              - cell "$148.00" [ref=f1e911]
              - cell "In stock" [ref=f1e912]
              - cell "Active" [ref=f1e915]
              - cell [ref=f1e918]:
                - button "Edit" [ref=f1e919] [cursor=pointer]
            - row [ref=f1e920]:
              - cell [ref=f1e921]:
                - link "Whole Milk Whole Milk restaurant stock item" [ref=f1e922] [cursor=pointer]:
                  - /url: /products/30000000-0000-4000-8000-000000000015
                  - generic [ref=f1e923]: Whole Milk
                  - generic [ref=f1e924]: Whole Milk restaurant stock item
              - cell "DAI-001" [ref=f1e925]
              - cell "Dairy & Eggs" [ref=f1e926]
              - cell "0" [ref=f1e927]
              - cell "8" [ref=f1e928]
              - cell "$42.00" [ref=f1e929]
              - cell "Out of stock" [ref=f1e930]
              - cell "Active" [ref=f1e933]
              - cell [ref=f1e936]:
                - button "Edit" [ref=f1e937] [cursor=pointer]
      - dialog [ref=f1e939]:
        - generic [ref=f1e940]:
          - heading "Add product" [level=2] [ref=f1e941]
          - button "Close" [ref=f1e942] [cursor=pointer]
        - generic [ref=f1e946]:
          - generic [ref=f1e947]:
            - text: Product name
            - textbox "Product name" [required] [ref=f1e948]
          - generic [ref=f1e949]:
            - text: SKU
            - textbox "SKU" [required] [ref=f1e950]
          - generic [ref=f1e951]:
            - text: Category
            - combobox "Category" [required] [ref=f1e952]:
              - option "Select category" [selected]
              - option "Bakery"
              - option "Beverages"
              - option "Cleaning Supplies"
              - option "Dairy & Eggs"
              - option "Dry Goods"
              - option "Meat & Poultry"
              - option "Packaging"
              - option "Produce"
              - option "PW empty description pw-1797509281390"
              - option "Seafood"
              - option "Spices & Seasonings"
          - generic [ref=f1e953]:
            - text: Unit price ($)
            - spinbutton "Unit price ($)" [required] [ref=f1e954]: "0"
          - generic [ref=f1e955]:
            - text: Low-stock threshold (branch minimum)
            - spinbutton "Low-stock threshold (branch minimum)" [required] [ref=f1e956]: "0"
          - generic [ref=f1e957]:
            - text: Description
            - textbox "Description" [ref=f1e958]
          - generic [ref=f1e959]:
            - button "Cancel" [ref=f1e960] [cursor=pointer]
            - button "Create product" [ref=f1e961] [cursor=pointer]
```

# Test source

```ts
  223 | test('anonymous protected-page navigation redirects to login and API access is rejected', async ({ page }) => {
  224 |   for (const path of ['/products', '/profile', '/users']) {
  225 |     await page.goto(path);
  226 |     await expect(page).toHaveURL(/\/login(?:$|\?)/);
  227 |   }
  228 |   expect(await page.evaluate(() => sessionStorage.getItem('apex.accessToken'))).toBeNull();
  229 |   const response = await page.request.get(`${apiBaseUrl}/api/v1/branches`);
  230 |   expect(response.status()).toBe(401);
  231 |   await page.screenshot({ path: test.info().outputPath('anonymous-login-redirect.png'), fullPage: true });
  232 | });
  233 | 
  234 | test('login page renders its unauthenticated sign-in form', async ({ page }, testInfo) => {
  235 |   await page.goto('/login');
  236 |   await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
  237 |   await expect(page.getByLabel(/^email address$/i)).toBeVisible();
  238 |   await expect(page.getByLabel(/^password$/i)).toBeVisible();
  239 |   await expect(page.getByRole('button', { name: /sign in to workspace/i })).toBeVisible();
  240 |   await page.screenshot({ path: testInfo.outputPath('login-sign-in-form.png'), fullPage: true });
  241 | });
  242 | 
  243 | test('BUG-API-001 — malformed JSON to public login should return HTTP 400', async ({ request }, testInfo) => {
  244 |   const response = await request.post(`${apiBaseUrl}/api/v1/auth/login`, {
  245 |     headers: { 'Content-Type': 'application/json' },
  246 |     data: '{"email":',
  247 |   });
  248 |   const result = {
  249 |     method: 'POST',
  250 |     path: '/api/v1/auth/login',
  251 |     requestContentType: 'application/json',
  252 |     requestBody: '{"email":',
  253 |     responseStatus: response.status(),
  254 |     responseHeaders: response.headers(),
  255 |     responseBody: await response.text(),
  256 |   };
  257 |   await testInfo.attach('malformed-login-json-response.json', {
  258 |     body: JSON.stringify(result, null, 2),
  259 |     contentType: 'application/json',
  260 |   });
  261 |   expect(response.status()).toBe(400);
  262 | });
  263 | 
  264 | test.describe('Description field validation — authenticated catalogue workflows', () => {
  265 |   test('TC-DESC-001 — blank optional category description saves and persists', async ({ page }, testInfo) => {
  266 |     await requireCredentials();
  267 |     await login(page);
  268 |     const categoryName = `PW empty description ${runId}`;
  269 |     await page.goto('/categories');
  270 |     const name = page.getByLabel('Category name');
  271 |     const description = page.getByLabel('Description');
  272 |     await name.fill(categoryName);
  273 |     await expect(description).toHaveValue('');
  274 |     await page.screenshot({ path: testInfo.outputPath('TC-DESC-001-empty-description-before-save.png'), fullPage: true });
  275 |     await page.getByRole('button', { name: 'Create category' }).click();
  276 |     const row = page.locator('article').filter({ hasText: categoryName });
  277 |     await expect(row).toBeVisible();
  278 |     await expect(row).toContainText('No description');
  279 |     await page.screenshot({ path: testInfo.outputPath('TC-DESC-001-category-saved-without-description.png'), fullPage: true });
  280 |     await page.reload();
  281 |     await expect(page.locator('article').filter({ hasText: categoryName })).toContainText('No description');
  282 |   });
  283 | 
  284 |   test('TC-DESC-002 — blank optional product description saves and persists', async ({ page }, testInfo) => {
  285 |     await requireCredentials();
  286 |     await login(page);
  287 |     const branches = await api(page, '/branches');
  288 |     expect(branches.status).toBe(200);
  289 |     const main = branches.data.find(branch => branch.code === 'MAIN' && branch.active);
  290 |     expect(main).toBeTruthy();
  291 |     await page.getByLabel('Active branch').selectOption(main.id);
  292 |     const category = await api(page, '/categories', 'POST', { name: `PW empty product description ${runId}`, description: 'Description boundary test' });
  293 |     expect(category.status).toBe(201);
  294 | 
  295 |     const productName = `PW Empty Description ${runId}`;
  296 |     const sku = `PW-ED-${Date.now()}`;
  297 |     await page.goto('/products');
  298 |     await page.getByRole('button', { name: 'Add product' }).click();
  299 |     await page.getByLabel('Product name').fill(productName);
  300 |     await page.getByLabel('SKU').fill(sku);
  301 |     await page.getByLabel('Category').selectOption(category.data.id);
  302 |     await page.getByLabel('Unit price ($)').fill('1.25');
  303 |     await page.getByLabel('Low-stock threshold (branch minimum)').fill('0');
  304 |     const description = page.getByLabel('Description');
  305 |     await expect(description).toHaveValue('');
  306 |     await page.screenshot({ path: testInfo.outputPath('TC-DESC-002-empty-description-before-save.png'), fullPage: true });
  307 |     await page.getByRole('button', { name: 'Create product' }).click();
  308 |     await expect(page.getByRole('dialog')).toBeHidden();
  309 |     const productRow = page.locator('tr').filter({ hasText: sku });
  310 |     await expect(productRow).toBeVisible();
  311 |     await expect(productRow).toContainText('—');
  312 |     await page.screenshot({ path: testInfo.outputPath('TC-DESC-002-product-saved-without-description.png'), fullPage: true });
  313 |     await page.reload();
  314 |     await expect(page.locator('tr').filter({ hasText: sku })).toContainText('—');
  315 |   });
  316 | 
  317 |   test('TC-DESC-003 — product description enforces the documented 4000-character UI boundary', async ({ page }, testInfo) => {
  318 |     await requireCredentials();
  319 |     await login(page);
  320 |     await page.goto('/products');
  321 |     await page.getByRole('button', { name: 'Add product' }).click();
  322 |     const description = page.getByLabel('Description');
> 323 |     await expect(description).toHaveAttribute('maxLength', '4000');
      |                               ^ Error: expect(locator).toHaveAttribute(expected) failed
  324 |     await description.fill('x'.repeat(4000));
  325 |     await description.pressSequentially('x');
  326 |     const actual = await description.inputValue();
  327 |     await page.screenshot({ path: testInfo.outputPath('TC-DESC-003-description-limit-boundary.png'), fullPage: true });
  328 |     expect(actual).toHaveLength(4000);
  329 |     await expect(description).toBeFocused();
  330 |   });
  331 | });
  332 | 
```