  
  $('#productsDropdown').hide();
  $('#productsUnit').hide();

  let products;
  let units;

  // function to fetch data from database
  async function loadProducts() {
    const { data, error } = await supabaseClient
      .from("Products")  // replace with your table name
      .select("*");
    products = data;
    units = data;
    if (error) {
      console.error("Error fetching products:", error);
      return;
    }

    if (!data || data.length === 0) {
      alert("No products found!");
      return;
  }
  
  // Clear previous table
  const tableHeader = document.getElementById("tableHeader");
  const tableBody = document.getElementById("tableBody");
  tableHeader.innerHTML = "";
  tableBody.innerHTML = "";
  
  // column name/display header
  let headersMap = { 
    id: "Product ID",
    prod_type: "Category",
    prod_name: "Product Name",
    prod_sale: "Product Sale",
    prod_unit: "Unit",
  };

  let headers = Object.keys(headersMap);


  // Create select options
  // function populateDropdownFromHeaders() {
  //   const filterSelect = document.getElementById("prodSelect");

  //   Object.entries(headersMap).forEach(([key, label]) => {
  //     const option = document.createElement("option");
  //     option.value = key;   // actual DB column
  //     option.textContent = label; // pretty label
  //     filterSelect.appendChild(option);
  //   });
  // }
  function populateDropdownFromData(data) {
    const prodTypeSelect = document.getElementById("prodSelect");
    const seen = new Set(); // track which product types we've already added
  
    data.forEach(row => {
      // if (row.prod_type && !seen.has(row.prod_type)) {
        if (ddlCustomerNumber.Items.Contains(new 
          ListItem(GetCustomerNumberCookie().ToString()))) {
        seen.add(row.prod_type);
        
        const option = document.createElement("option");
        option.value = row.prod_type;
        option.textContent = row.prod_type; // you could format/beautify here
        prodTypeSelect.appendChild(option);
      }
    });
  };

  // Run once when page loads
  populateDropdownFromData(data); // build dropdown from data

  };

    // add relevant products from chosen category
    function populateProducts(product){
      const prodName = document.getElementById("productsDropdown");
      const seenProd = new Set();
  
      product.forEach(row => {
        if(row.prod_name && !seenProd.has(row.prod_name) && row.prod_type == $('#prodSelect').val()) {
          seenProd.add(row.prod_name," ",row.prod_unit);
        const option = document.createElement("option");
        option.value = row.prod_name;
        option.textContent = row.prod_name;
        prodName.appendChild(option);
        }
      })

    };

    function populateUnits(product) {
      const prodUnit = document.getElementById("productsUnit");
      const seenUnit = new Set();

      product.forEach(row => {
        if(row.prod_name == $('#productsDropdown').val()) {
          console.log('inside here. Unit: ' + row.prod_unit);
          seenUnit.add(String(row.prod_unit));
          const option = document.createElement("option");
          option.value = String(row.prod_unit);
          option.textContent = String(row.prod_unit);
          prodUnit.appendChild(option);
        }
      })
    };

    function addWastage(waste) {
      
    }

  $(document).ready(function() {
    $('#productsDropdown').hide();
    $('#productsUnit').hide();
    // only show product dropdown if category selected
    $('#prodSelect').on('change',function() {
      $('#productsDropdown').val("");
      $('#productsUnit').val("");

      if($(this).val() != "") {
        $('#productsDropdown').show();
        populateProducts(products);
      } else {
        $('#productsDropdown').hide();
      };
      // only show unit dropdown if product selected
      $('#productsDropdown').on('change',function() {
        if($(this).val() != "") {
          $('#productsUnit').show();
          populateUnits(products);
        } else {
          $('#productsUnit').hide();
        }
      })
    })

  // Create table rows
  function addWastage(waste) {
    console.log("waste" + waste);
    const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.textContent = waste; // show empty string if column is missing
      tr.appendChild(td);
    tableBody.appendChild(tr);
    }

  $('#addWastage').on('click',function() { 
    if($('#prodSelect').val() != "" && $('#productsDropdown').val() != "" && $('#productsUnit') != "") {
      console.log('pdval: ' + $('#productsDropdown').val())
      addWastage($('#productsDropdown').val())
    }
    })
  })