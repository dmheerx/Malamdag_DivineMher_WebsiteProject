import binagolImage from '../assets/images/binagol.jpg';
import moronImage from '../assets/images/moron.jpg';
import sumanLatikImage from '../assets/images/suman-latik.jpg';
import bukayoImage from '../assets/images/bukayo.jpg';
import roscasImage from '../assets/images/roscas.jpg';
import jackfruitChipsImage from '../assets/images/jackfruit-chips.jpg';
import kamoteChipsImage from '../assets/images/kamote-chips.jpg';
import kabkabChipsImage from '../assets/images/kabkab-chips.jpg';
import risemoImage from '../assets/images/risemo.jpg';
import icecreamImage from '../assets/images/icecream.jpg';
import pineappleTartImage from '../assets/images/pineapple-tart.jpg';
import bukoTartImage from '../assets/images/buko-tart.jpg';
import cassavaCakeImage from '../assets/images/cassava-cake.jpg';
import chickenBarbecueImage from '../assets/images/chicken-barbecue.jpg';
import budbodImage from '../assets/images/budbod.jpg';
import vegetableChipsImage from '../assets/images/vegetable-chips.jpg';
import inutokImage from '../assets/images/inutok.jpg';
import kinarabuImage from '../assets/images/kinarabu.jpg';
import hubhubImage from '../assets/images/hubhub.jpg';
import tubaImage from '../assets/images/tuba.jpg';

const foods = [
  {
    id: 1,
    name: "Binagol",
    category: "Native Delicacy",
    origin: "Dagami, Leyte",
    description: "A famous Leyte delicacy made from mashed talyan, coconut milk, and sugar, traditionally cooked inside a coconut shell.",
    bestPairedWith: "Hot coffee or ginger tea",
    ingredients: ["talyan (giant taro)", "coconut milk", "sugar", "egg yolk"],
    image: binagolImage
  },
  {
    id: 2,
    name: "Chocolate Moron",
    category: "Native Delicacy",
    origin: "Leyte Province",
    description: "A sticky rice delicacy made with glutinous rice, coconut milk, and chocolate, wrapped in banana leaves.",
    bestPairedWith: "Hot chocolate or coffee",
    ingredients: ["glutinous rice", "coconut milk", "cocoa powder", "sugar"],
    image: moronImage
  },
  {
    id: 3,
    name: "Suman-Latik",
    category: "Native Delicacy",
    origin: "Leyte Province",
    description: "A traditional sticky rice delicacy cooked with coconut milk and served with sweet latik sauce.",
    bestPairedWith: "Hot coffee or sikwate",
    ingredients: ["glutinous rice", "coconut milk", "sugar", "coconut cream (for latik)"],
    image: sumanLatikImage
  },
  {
    id: 4,
    name: "Bukayo",
    category: "Sweet Delicacy",
    origin: "Burauen, Leyte",
    description: "A sweet coconut delicacy made by simmering young coconut strips with sugar until sticky and chewy.",
    bestPairedWith: "Black coffee or salabat",
    ingredients: ["young coconut strips", "sugar", "water"],
    image: bukayoImage
  },
  {
    id: 5,
    name: "Roscas",
    category: "Pasalubong",
    origin: "Barugo, Leyte",
    description: "A traditional crunchy ring-shaped cookie associated with Leyte, known for its sweet taste and distinctive texture.",
    bestPairedWith: "Coffee or hot chocolate",
    ingredients: ["flour", "sugar", "eggs", "lard or butter", "baking powder"],
    image: roscasImage
  },
  {
    id: 6,
    name: "Jackfruit Chips",
    category: "Local Snacks",
    origin: "Baybay City, Leyte",
    description: "Crispy and naturally sweet chips made from locally sourced jackfruit.",
    bestPairedWith: "Fresh fruit juice",
    ingredients: ["jackfruit", "cooking oil", "sugar", "salt"],
    image: jackfruitChipsImage
  },
  {
    id: 7,
    name: "Kamote Chips",
    category: "Local Snacks",
    origin: "Baybay City, Leyte",
    description: "Thin and crunchy sweet potato chips made from locally grown root crops.",
    bestPairedWith: "Iced tea or fruit juice",
    ingredients: ["sweet potato (kamote)", "cooking oil", "salt"],
    image: kamoteChipsImage
  },
  {
    id: 8,
    name: "Kabkab Chips",
    category: "Local Snacks",
    origin: "Baybay City, Leyte",
    description: "A crispy cassava-based snack traditionally prepared from grated cassava.",
    bestPairedWith: "Coffee or fresh juice",
    ingredients: ["cassava", "cooking oil", "salt", "sugar"],
    image: kabkabChipsImage
  },
  {
    id: 9,
    name: "Rice Sesame Mongo (RISEMO)",
    category: "Local Snacks",
    origin: "Baybay City, Leyte",
    description: "A locally developed food product combining rice, sesame, and nutritious mung beans.",
    bestPairedWith: "Fresh fruit juice or milk",
    ingredients: ["rice", "sesame seeds", "mung beans", "sugar"],
    image: risemoImage
  },
  {
    id: 10,
    name: "Kamote & Langka Ice Cream",
    category: "Dessert",
    origin: "Baybay City, Leyte",
    description: "A creamy frozen dessert made using sweet potatoes/jackfruit, milk, and sugar.",
    bestPairedWith: "Wafer sticks or biscuits",
    ingredients: ["sweet potato (kamote)", "jackfruit (langka)", "milk", "sugar", "cream"],
    image: icecreamImage
  },
  {
    id: 11,
    name: "Pineapple Tart",
    category: "Pastry",
    origin: "Baybay City, Leyte",
    description: "A sweet pastry featuring a delicious pineapple filling enclosed in a golden crust.",
    bestPairedWith: "Hot coffee or tea",
    ingredients: ["flour", "butter", "pineapple", "sugar", "eggs"],
    image: pineappleTartImage
  },
  {
    id: 12,
    name: "Buko Tart",
    category: "Pastry",
    origin: "Baybay City, Leyte",
    description: "A sweet pastry with a golden crust and delicious young coconut filling.",
    bestPairedWith: "Coffee or tea",
    ingredients: ["flour", "butter", "young coconut (buko)", "sugar", "eggs"],
    image: bukoTartImage
  },
  {
    id: 13,
    name: "Cassava Cake",
    category: "Dessert",
    origin: "Baybay City, Leyte",
    description: "A soft and chewy cake made from grated cassava, coconut milk, and sugar, often finished with a creamy topping.",
    bestPairedWith: "Hot coffee or ginger tea",
    ingredients: ["grated cassava", "coconut milk", "sugar", "eggs", "condensed milk"],
    image: cassavaCakeImage
  },
  {
    id: 14,
    name: "Chicken Barbecue",
    category: "Main Dish",
    origin: "Leyte Province",
    description: "Grilled chicken marinated with soy sauce, calamansi, garlic, and seasonings.",
    bestPairedWith: "Garlic rice and atchara",
    ingredients: ["chicken", "soy sauce", "calamansi", "garlic", "sugar", "pepper"],
    image: chickenBarbecueImage
  },
  {
    id: 15,
    name: "Budbod",
    category: "Native Delicacy",
    origin: "Baybay City, Leyte",
    description: "A traditional sticky rice delicacy made with glutinous rice and coconut milk, wrapped in banana leaves.",
    bestPairedWith: "Hot chocolate or coffee",
    ingredients: ["glutinous rice", "coconut milk", "sugar", "banana leaves"],
    image: budbodImage
  },
  {
    id: 16,
    name: "Vegetable Chips",
    category: "Local Snacks",
    origin: "Baybay City, Leyte",
    description: "Crunchy snack products made from locally sourced vegetables and prepared through drying or frying.",
    bestPairedWith: "Fresh fruit juice",
    ingredients: ["mixed vegetables", "cooking oil", "salt"],
    image: vegetableChipsImage
  },
  {
    id: 17,
    name: "Inutok",
    category: "Traditional Dish",
    origin: "Carigara, Leyte",
    description: "A traditional dish made with small freshwater shrimp, young coconut, and spices, wrapped in banana leaves and steamed.",
    bestPairedWith: "Steamed rice",
    ingredients: ["small freshwater shrimp", "young coconut", "onion", "garlic", "ginger", "banana leaves"],
    image: inutokImage
  },
  {
    id: 18,
    name: "Kinarabu",
    category: "Traditional Dish",
    origin: "Palo, Leyte",
    description: "A traditional Waray salad prepared with fern leaves, dried anchovies, vegetables, vinegar, and toasted grated coconut.",
    bestPairedWith: "Grilled fish and rice",
    ingredients: ["fern leaves (pako)", "dried anchovies", "tomato", "onion", "vinegar", "toasted grated coconut"],
    image: kinarabuImage
  },
  {
    id: 19,
    name: "Hubhub",
    category: "Native Delicacy",
    origin: "Carigara, Leyte",
    description: "A traditional cassava-based delicacy cooked slowly over charcoal and traditionally wrapped in bamboo.",
    bestPairedWith: "Hot coffee or salabat",
    ingredients: ["grated cassava", "coconut milk", "sugar", "banana leaves"],
    image: hubhubImage
  },
  {
    id: 20,
    name: "Tuba",
    category: "Traditional Beverage",
    origin: "Leyte Province",
    description: "A traditional fermented beverage made from freshly collected coconut sap.",
    bestPairedWith: "Local savory dishes",
    ingredients: ["coconut sap", "natural fermentation (no additives)"],
    image: tubaImage
  }
];

export default foods;
