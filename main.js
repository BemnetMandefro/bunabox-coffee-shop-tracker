const shop = {
  name: "BunaBox",
  location: "Addis Ababa",
  owner: "Hana",
  hours: { open: "07:00", close: "20:00" },
};

const orders = [
  { id: 1, customer: "Abel",  item: "Coffee",    qty: 2, price: 80,  status: "Paid" },
  { id: 2, customer: "Sara",  item: "Tea",       qty: 1, price: 40,  status: "Paid",    note: "Extra sugar" },
  { id: 3, customer: "Dawit", item: "Sandwich",  qty: 2, price: 120, status: "Pending" },
  { id: 4, customer: "Liya",  item: "Macchiato", qty: 1, price: 100, status: "Paid" },
  { id: 5, customer: "Mahi",  item: "Juice",     qty: 1, price: 90,  status: "Paid",    note: "No ice" },
  { id: 6, customer: "Nahom", item: "Cake",      qty: 2, price: 70,  status: "Pending" },
  { id: 7, customer: "Selam", item: "Coffee",    qty: 3, price: 80,  status: "Paid" },
  { id: 8, customer: "Yonas", item: "Tea",       qty: 4, price: 40,  status: "Pending", note: "To go" },
  { id: 9, customer: "Betty", item: "Juice",     qty: 1, price: 90,  status: "Paid" },
];

const LINE = "=".repeat(44);
const DASH = "-".repeat(44);

function calculateTotal(qty, price) {
  return qty * price;
}

const formatId = function (id) {
  return "#" + String(id).padStart(3, "0");
};

const formatMoney = (amount, currency = "ETB") => `${amount} ${currency}`;

const ordersWithTotals = orders.map((order) => ({
  ...order,
  total: calculateTotal(order.qty, order.price),
}));

const isPaid = (order) => order.status === "Paid";
const isPending = (order) => order.status === "Pending";

function filterOrders(list, callback) {
  return list.filter(callback);
}

function sumAll(...numbers) {
  return numbers.reduce((sum, n) => sum + n, 0);
}

function getPaidOrders() {
  return filterOrders(ordersWithTotals, isPaid);
}

function getPendingOrders() {
  return filterOrders(ordersWithTotals, isPending);
}

function sumTotals(list) {
  return list.reduce((sum, order) => sum + order.total, 0);
}

function getAverageOrderValue() {
  const totalValue = sumTotals(ordersWithTotals);
  return (totalValue / ordersWithTotals.length).toFixed(2);
}

function getMostExpensiveOrder() {
  return ordersWithTotals.reduce((max, order) =>
    order.total > max.total ? order : max
  );
}

function getCheapestOrder() {
  return ordersWithTotals.reduce((min, order) =>
    order.total < min.total ? order : min
  );
}

function getUniqueItems() {
  return [...new Set(ordersWithTotals.map((order) => order.item))];
}

function findCustomerOrder(name) {
  return ordersWithTotals.find(
    (order) => order.customer.toLowerCase() === name.toLowerCase()
  );
}

function filterByItem(itemName) {
  return ordersWithTotals.filter((order) => order.item === itemName);
}

function getStatusLabel(status) {
  switch (status) {
    case "Paid":
      return "Completed";
    case "Pending":
      return "Waiting for payment";
    default:
      return "Unknown";
  }
}

function applyDiscount(order, percent = 10) {
  const discounted = order.total - (order.total * percent) / 100;
  return { ...order, total: discounted, discountApplied: `${percent}%` };
}

function groupByStatus(list) {
  return list.reduce((groups, order) => {
    if (!groups[order.status]) {
      groups[order.status] = [];
    }
    groups[order.status].push(order);
    return groups;
  }, {});
}

function printHeader(shopInfo) {
  const { name, location, owner } = shopInfo;
  console.log(LINE);
  console.log("   BUNABOX COFFEE SHOP DAILY REPORT");
  console.log(LINE);
  console.log(`Shop: ${name}`);
  console.log(`Location: ${location}`);
  console.log(`Owner: ${owner}`);
}

function printSection(title) {
  console.log(`\n${title}`);
  console.log(DASH);
}

function printOrderTable() {
  printSection("CUSTOMER ORDERS");
  console.log(
    "Order".padEnd(8) +
      "Customer".padEnd(11) +
      "Item".padEnd(12) +
      "Qty".padEnd(6) +
      "Total".padEnd(8) +
      "Status"
  );
  console.log(DASH);

  for (const order of ordersWithTotals) {
    const { id, customer, item, qty, total, status } = order;
    console.log(
      formatId(id).padEnd(8) +
        customer.padEnd(11) +
        item.padEnd(12) +
        String(qty).padEnd(6) +
        String(total).padEnd(8) +
        status
    );
  }
  console.log(DASH);
}

function printOrderSummary() {
  printSection("ORDER SUMMARY");
  console.log(`Total Orders: ${ordersWithTotals.length}`);
  console.log(`Paid Orders: ${getPaidOrders().length}`);
  console.log(`Pending Orders: ${getPendingOrders().length}`);
}

function printFinancialSummary() {
  printSection("FINANCIAL SUMMARY");
  const revenue = sumTotals(getPaidOrders());
  const outstanding = sumTotals(getPendingOrders());
  console.log(`Revenue Collected: ${formatMoney(revenue)}`);
  console.log(`Outstanding Amount: ${formatMoney(outstanding)}`);
  console.log(`Total Order Value: ${formatMoney(revenue + outstanding)}`);
  console.log(`Average Order Value: ${formatMoney(getAverageOrderValue())}`);
}

function printMostExpensive() {
  printSection("MOST EXPENSIVE ORDER");
  const { customer, item, total, status } = getMostExpensiveOrder();
  console.log(`Customer: ${customer}`);
  console.log(`Item: ${item}`);
  console.log(`Order Total: ${formatMoney(total)}`);
  console.log(`Payment Status: ${status}`);
}

function printUniqueItems() {
  printSection("UNIQUE ITEMS ORDERED");
  console.log(getUniqueItems().join(", "));
}

function printCustomerSearch(name) {
  printSection("CUSTOMER SEARCH");
  console.log(`Searching for: ${name}`);
  const order = findCustomerOrder(name);

  if (order) {
    console.log(`Customer: ${order.customer}`);
    console.log(`Item: ${order.item}`);
    console.log(`Quantity: ${order.qty}`);
    console.log(`Payment Status: ${order.status}`);
    console.log(`Note: ${order.note?.toUpperCase() ?? "No note"}`);
  } else {
    console.log("No order found for this customer.");
  }
}

function printExtras() {
  printSection("EXTRA INSIGHTS");

  const cheapest = getCheapestOrder();
  console.log(`Cheapest Order: ${cheapest.customer} - ${cheapest.item} (${formatMoney(cheapest.total)})`);

  const bigOrders = ordersWithTotals.filter((o) => o.qty > 2).length;
  console.log(`Orders with more than 2 items: ${bigOrders}`);

  const pendingValue = sumTotals(getPendingOrders());
  console.log(`Extra revenue if all pending orders are settled: ${formatMoney(pendingValue)}`);

  const pendingNames = getPendingOrders().map((o) => o.customer).join(", ");
  console.log(`Pending customers: ${pendingNames}`);
  console.log(`Juice orders: ${filterByItem("Juice").length}`);

  const discounted = applyDiscount(ordersWithTotals[0], 15);
  console.log(
    `Discount demo: ${ordersWithTotals[0].customer} ${ordersWithTotals[0].total} -> ${discounted.total} ETB (${discounted.discountApplied} off)`
  );
  console.log(`Original total unchanged: ${ordersWithTotals[0].total} ETB`);

  console.log(`Sum of first three order totals: ${sumAll(...ordersWithTotals.slice(0, 3).map((o) => o.total))} ETB`);

  const grouped = groupByStatus(ordersWithTotals);
  for (const [status, list] of Object.entries(grouped)) {
    console.log(`${status} (${getStatusLabel(status)}): ${list.length} orders`);
  }

  console.log("Order notes:");
  ordersWithTotals.forEach(({ id, customer, note }) => {
    if (note) console.log(`  ${formatId(id)} ${customer}: ${note}`);
  });
}

function printJsonReport() {
  printSection("JSON REPORT");

  const revenue = sumTotals(getPaidOrders());
  const outstanding = sumTotals(getPendingOrders());

  const report = {
    shop: { name: shop.name, location: shop.location, owner: shop.owner },
    statistics: {
      totalOrders: ordersWithTotals.length,
      paidOrders: getPaidOrders().length,
      pendingOrders: getPendingOrders().length,
    },
    financials: {
      revenue,
      outstanding,
      averageOrderValue: Number(getAverageOrderValue()),
    },
  };

  const jsonString = JSON.stringify(report, null, 2);
  console.log(jsonString);

  const parsed = JSON.parse(jsonString);
  console.log(`\nParsed back: ${parsed.shop.name} collected ${parsed.financials.revenue} ETB`);
}

function printLanguageDemos() {
  printSection("TYPE CONVERSION AND LOGIC DEMOS");

  let quantityFromText = "3";
  console.log(`Explicit conversion: Number("3") + 2 = ${Number(quantityFromText) + 2}`);
  console.log(`Coercion: "3" + 2 = "${quantityFromText + 2}" (string joined)`);
  console.log(`Coercion: "3" * 2 = ${quantityFromText * 2} (string became number)`);
  console.log(`Loose vs strict: 3 == "3" is ${3 == "3"}, 3 === "3" is ${3 === "3"}`);

  const sample = ordersWithTotals[2];
  const needsAttention = (sample.status === "Pending" && sample.total > 200) || sample.qty > 5;
  console.log(`${sample.customer} needs attention? ${needsAttention}`);

  const values = [0, "", null, undefined, "BunaBox", 42];
  values.forEach((v) => console.log(`  ${String(v) || '""'} is ${v ? "truthy" : "falsy"}`));

  const total = sumTotals(ordersWithTotals);
  const dayRating = total > 1000 ? "Great day" : "Average day";
  console.log(`Day rating (ternary): ${dayRating}`);

  if (total >= 1500) {
    console.log("Sales level: Excellent");
  } else if (total >= 800) {
    console.log("Sales level: Good");
  } else {
    console.log("Sales level: Low");
  }

  {
    const temp = "block scoped";
    console.log(`Inside block: ${temp}`);
  }
  console.log(`Outside block: typeof temp = ${typeof temp}`);
}

function printFooter() {
  console.log(`\n${LINE}`);
  console.log("           END OF REPORT");
  console.log(LINE);
}

function generateReport() {
  printHeader(shop);
  printOrderTable();
  printOrderSummary();
  printFinancialSummary();
  printMostExpensive();
  printUniqueItems();
  printCustomerSearch("Liya");
  printExtras();
  printJsonReport();
  printLanguageDemos();
  printFooter();
}

generateReport();