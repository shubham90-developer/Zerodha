const HoldingModel = require("../Models/HoldingModel.js");
const PositionModel = require("../Models/PositionModel.js");
const OrdersModel = require("../Models/OrdersModel.js");

module.exports.allHoldings = async (req, res) => {
  const allHoldings = await HoldingModel.find({});
  res.json(allHoldings);
};

module.exports.allPositions = async (req, res) => {
  const allPositions = await PositionModel.find({});
  res.json(allPositions);
};

module.exports.Orders = async (req, res) => {
  const newOrder = new OrdersModel({
    name: req.body.name,
    quantity: req.body.qty,
    price: req.body.price,
    mode: req.body.mode,
  });
  console.log(typeof newOrder.quantity);
  console.log(req.body);
  await newOrder.save();
  // const holding = await HoldingModel.find({ name: newOrder.name });
  const newHolding = new HoldingModel({
    name: newOrder.name,
    qty: newOrder.quantity,
    avg: newOrder.price,
    price: newOrder.price,
    net: (newOrder.price * newOrder.quantity).toString(),
    day: "+0.35%",
  });
  await newHolding.save();
  console.log("order saved");
};
