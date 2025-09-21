import categoryModel from "../models/Categories.js";

const addCategory = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.json({ success: false, message: "Name not provided" });
    }

    let categoryDoc = await categoryModel.findOne({});

    if (!categoryDoc) {
      return res.json({ success: false, message: "categorydoc not found" });
    }

    if (categoryDoc.category.includes(name)) {
      return res.json({ success: false, message: "category already exists" });
    }

    categoryDoc.category.push(name);
    await categoryDoc.save();

    res.json({
      success: true,
      message: "Category Added",
      category: categoryDoc.category,
    });
  } catch (err) {
    console.log(err);
    res.json({ success: false, message: err });
  }
};

const addSubCategory = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.json({ success: false, message: "Name not provided" });
    }

    const categoryDoc = await categoryModel.findOne({});

    if (!categoryDoc) {
      return res.json({
        success: false,
        message: "Could not find categoryDoc",
      });
    }

    if (categoryDoc.subCategory.includes(name)) {
      return res.json({
        success: false,
        message: "sub category already exists",
      });
    }

    categoryDoc.subCategory.push(name);
    await categoryDoc.save();

    res.json({
      success: true,
      message: "Sub Category Added",
      category: categoryDoc.subCategory,
    });
  } catch (err) {
    console.log(err);
    res.json({ success: false, message: err });
  }
};

const addHeading = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.json({ success: false, message: "Heading not provided" });
    }

    const categoryDoc = await categoryModel.findOne({});

    if (!categoryDoc) {
      return res.json({
        success: false,
        message: "Could not find categoryDoc",
      });
    }

    if (categoryDoc.heading.includes(name)) {
      return res.json({
        success: false,
        message: "Heading already exists",
      });
    }

    categoryDoc.heading.push(name);
    await categoryDoc.save();

    res.json({
      success: true,
      message: "Sub Category Added",
      category: categoryDoc.subCategory,
    });
  } catch (err) {
    console.log(err);
    res.json({ success: false, message: err });
  }
};

const getCategory = async (req, res) => {
  try {
    const categoryDoc = await categoryModel.findOne({});

    if (!categoryDoc) {
      return res.json({
        success: false,
        message: "Error fetching category doc",
      });
    }

    res.json({ success: true, category: categoryDoc.category });
  } catch (err) {
    console.log(err);
    res.json({ success: false, message: err });
  }
};

const getSubCategory = async (req, res) => {
  try {
    const categoryDoc = await categoryModel.findOne({});

    if (!categoryDoc) {
      return res.json({
        success: false,
        message: "Error fetching category doc",
      });
    }

    res.json({ success: true, subCategory: categoryDoc.subCategory });
  } catch (err) {
    console.log(err);
    res.json({ success: false, message: err });
  }
};

const getHeading = async (req, res) => {
  try {
    const categoryDoc = await categoryModel.findOne({});

    if (!categoryDoc) {
      return res.json({
        success: false,
        message: "Error fetching category doc",
      });
    }
    res.json({ success: true, heading: categoryDoc.heading });
  } catch (err) {
    console.log(err);
    res.json({ success: false, message: err });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.json({ success: false, message: "Name not provided" });
    }

    const categoryDoc = await categoryModel.findOne({});

    if (!categoryDoc) {
      return res.json({ success: false, message: "Category doc not found" });
    }

    let categories = categoryDoc.category;

    if (!categories.includes(name)) {
      return res.json({
        success: false,
        message: "Category not found in list",
      });
    }

    categories = categories.filter((cat) => cat !== name);

    categoryDoc.category = categories;
    await categoryDoc.save();

    res.json({
      success: true,
      message: "Category deleted",
      category: categoryDoc.category,
    });
  } catch (err) {
    console.log(err);
    res.json({ success: false, message: err.message || "Server Error" });
  }
};

const deleteSubCategory = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.json({ success: false, message: "Name not provided" });
    }

    const categoryDoc = await categoryModel.findOne({});
    if (!categoryDoc) {
      return res.json({
        success: false,
        message: "Error finding category doc",
      });
    }

    const subCategory = categoryDoc.subCategory;

    if (subCategory.includes(name)) {
      const index = subCategory.indexOf(name);
      subCategory.splice(index, 1);
      await categoryDoc.save();

      return res.json({
        success: true,
        message: "SubCategory deleted",
        category: categoryDoc.subCategory,
      });
    } else {
      return res.json({
        success: false,
        message: "SubCategory not found",
      });
    }
  } catch (err) {
    console.log(err);
    res.json({ success: false, message: err.message || "Server Error" });
  }
};

const deleteHeading = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.json({ success: false, message: "Name not provided" });
    }

    const categoryDoc = await categoryModel.findOne({});
    if (!categoryDoc) {
      return res.json({
        success: false,
        message: "Error finding category doc",
      });
    }

    const headings = categoryDoc.heading;

    if (headings.includes(name)) {
      const index = headings.indexOf(name);
      headings.splice(index, 1);
      await categoryDoc.save();

      return res.json({
        success: true,
        message: "Heading deleted",
        category: categoryDoc.heading,
      });
    } else {
      return res.json({
        success: false,
        message: "Heading not found",
      });
    }
  } catch (err) {
    console.log(err);
    res.json({ success: false, message: err.message || "Server Error" });
  }
};

export {
  addCategory,
  deleteHeading,
  addSubCategory,
  addHeading,
  deleteSubCategory,
  getCategory,
  getHeading,
  getSubCategory,
  deleteCategory,
};
