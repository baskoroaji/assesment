/**
 * @typedef {object} Item
 * @property {number} id
 * @property {string} name
 * @property {number} unitPrice
 * @property {string} unit
 *
 * Generates sample database
 * @returns {{ items: { [itemId: number]: Item }}}
 */
function buildDatabase() {
  const items = [
    { id: 1, name: "item1", unitPrice: 1.45, unit: "kg" },
    { id: 2, name: "item2", unitPrice: 1.23, unit: "kg" },
    { id: 3, name: "item3", unitPrice: 2.35, unit: "g" },
    { id: 4, name: "item4", unitPrice: 4.56, unit: "kg" },
    { id: 5, name: "item5", unitPrice: 1.34, unit: "kg" },
    { id: 6, name: "item6", unitPrice: 5.67, unit: "kg" },
    { id: 7, name: "item7", unitPrice: 2.34, unit: "g" },
    { id: 8, name: "item8", unitPrice: 3.45, unit: "kg" },
    { id: 9, name: "item9", unitPrice: 9.1, unit: "kg" },
    { id: 10, name: "item10", unitPrice: 1, unit: "g" },
    { id: 11, name: "item11", unitPrice: 2.13, unit: "g" },
    { id: 12, name: "item12", unitPrice: 2.64, unit: "kg" },
    { id: 13, name: "item13", unitPrice: 2.85, unit: "kg" },
    { id: 14, name: "item14", unitPrice: 2.71, unit: "kg" },
    { id: 15, name: "item15", unitPrice: 1.49, unit: "kg" },
    { id: 16, name: "item16", unitPrice: 1.78, unit: "g" },
    { id: 17, name: "item17", unitPrice: 1.59, unit: "kg" },
    { id: 18, name: "item18", unitPrice: 3.55, unit: "g" },
    { id: 19, name: "item19", unitPrice: 4.05, unit: "kg" },
  ];

  const outputDatabase = { items: {} };
  items.forEach((item) => {
    outputDatabase.items[item.id] = item;
  });
  return outputDatabase;
}

const database = buildDatabase();


//Parsing input calculate data from "1,1,kg;2,1,kg to [[1,1,kg],[2,1,kg]]"
function parseCalculateData(data){
  const allDatas = data.datas.split(";");
  const toSumDatas = [];
  for (let i = 0; i < allDatas.length; i++){
    toSumDatas[i] = allDatas[i].split(",");
  }
  return toSumDatas;
}
/*
rounding the price using math.round refactor from if else condition because too redundant
returning a value of decimal nearest 5 cents example 1.27 -> 1.25 or 1.23 -> 1.25
*/
function roundPriceCalculation(price){
  return Number((Math.round(price / 0.05)* 0.05).toFixed(2));
}

//Parsing input query returning value of id of the data"
function parseQueryData(data){
  const allDatas = data.datas.split(",");
      const idDatas = [];
      for (let i = 0; i < allDatas.length; i++) {
        idDatas[i] = allDatas[i];
      }
      return idDatas
}

/*
calculate function is to calculate the data that already parsed returning answer
refactoring variable from var to let for more safe because of block-level scope to reduce bugs in the function
and using ternary operator to increase readability and much simpler code
*/
function calculate(data){
  const toSumDatas = parseCalculateData(data);
      let sum;
      for (let [id, num, unit] of toSumDatas) {
        let price = database.items[id].unitPrice;

        if (database.items[id].unit == "g") {
          price = price * 1000;
        }

        if (unit == "g") {
          num = num / 1000;
        }

      sum = sum ? sum + price * num : price * num;
      }

      sum = sum ? (answer = roundPriceCalculation(sum)) : (answer = 0)
      return answer
  }

  /*
query function is to query the data that already parsed returning answer
refactoring variable from var to let for more safe because of block-level scope to reduce bugs in the function
and using ternary operator to increase readability and much simpler code
*/
  function query(data){
    const idDatas = parseQueryData(data)
    let outputItems = [];
      for (let id in idDatas) {
        let realId = idDatas[id];
        let outputItem = { itemId: realId * 1, kgPrice: 0 };

        if (database.items[realId].unit === "g"){
          outputItem.kgPrice = database.items[realId].unitPrice * 1000
        }
        else{
          outputItem.kgPrice = database.items[realId].unitPrice * 1;
        }
        outputItems.push(outputItem);
      }

      outputItems = outputItems.length > 0 ? answer = outputItems : answer = []

      return answer
     
  }

  /*
  summaryApi is a main function to be tested and should return based on their parameter action
   - calculate is returning from calculate function
   - query is returning from query function
  refactoring from switch case to if else for much better readability and scalability 
  removing output variable because it is unnecessary
  */
function summaryApi(largeData) {

  if (largeData.action === "calculate"){
    return calculate(largeData);
  }

  else if (largeData.action === "query") {
    return query(largeData);
  }

  else {
    return undefined;
  }
}

const testDatas = [
  {
    testNo: 1,
    input: {
      action: "calculate",
      datas: "1,1,kg;2,2,kg;3,0.15,kg;4,4,kg",
    },
    expectedOutput: 374.65,
  },
  {
    testNo: 2,
    input: {
      action: "calculate",
      datas: "9,10,kg;12,1,kg;16,400,g",
    },
    expectedOutput: 805.65,
  },
  {
    testNo: 3,
    input: {
      action: "query",
      datas: "1",
    },
    expectedOutput: [
      { itemId: 1, kgPrice: 1.45 }
    ],
  },
  {
    testNo: 4,
    input: {
      action: "query",
      datas: "1,2,3,4",
    },
    expectedOutput: [
      { itemId: 1, kgPrice: 1.45 },
      { itemId: 2, kgPrice: 1.23 },
      { itemId: 3, kgPrice: 2350 },
      { itemId: 4, kgPrice: 4.56 },
    ],
  },
];

function testFunction() {
  testDatas.forEach(({ testNo, input, expectedOutput }) => {
    const receivedOutput = summaryApi(input);

    if (typeof receivedOutput === "object") {
      if (JSON.stringify(receivedOutput) !== JSON.stringify(expectedOutput)) {
        console.error(
          `Failed test #${testNo}, Expected: `,
          expectedOutput,
          "Received: ",
          receivedOutput,
        );
      } else {
        console.info(`Passed test #${testNo}`);
      }
    } else {
      if (receivedOutput !== expectedOutput) {
        console.error(
          `Failed test #${testNo}, Expected: `,
          expectedOutput,
          "Received: ",
          receivedOutput,
        );
      } else {
        console.info(`Passed test #${testNo}`);
      }
    }
  });
}

testFunction();
