import Banner from "../models/banner.js";

export class BannerController {
  static async CreateNewBanner(req, res, next) {
    const Title = req.body.Title;
    const Subtitle = req.body.Subtitle;
    const Image = req.file;
    const Link = req.body.Link;
    const StartDate = req.body.StartDate;
    const EndDate = req.body.EndDate;
    const Order = req.body.Order;
    try {
      const newBanner = await Banner.create({
        // THIS IS THE C IN CRUD OPERATION
        Title,
        Subtitle,
        Image: Image.path,
        Link,
        isActive: true,
        StartDate,
        EndDate,
        Order,
      });
      if (newBanner) {
        return res.status(201).json({
          message: " Banner created successfully",
          newBanner: newBanner,
        });
      } else {
        return res.status(400).json({
          message: "Banner wasnt created",
          r,
        });
      }
    } catch (error) {
      next(error);
    }
  }

  static async getBanners(req, res, next) {
    //this is R in CRUD
    try {
      const getBanner = await Banner.find({});
      if (getBanner === 0) {
        return res.status(400).json({ message: "No Banner Found" });
      } else {
        return res.status(200).json({ getBanner });
      }
    } catch (error) {
      next(error);
    }
  }

  static async updateBanners(req, res, next) {
    // this is the U in CRUD

    const {
      newTitle,
      newSubtitle,
      newLink,
      newStartDate,
      newEndDate,
      newOrder,
    } = req.body;
    const getData = {}; // USED IT TO STORE THE USER IMPUT TO ENABLE ME UPDATE ALL AT ONCE AND NOT ONE ONE

    try {
      if (newTitle) {
        getData.Title = newTitle;
      }

      if (newSubtitle) {
        getData.Subtitle = newSubtitle;
      }

      if (newLink) {
        getData.Link = newLink;
      }

      if (newStartDate) {
        getData.StartDate = newStartDate;
      }

      if (newEndDate) {
        getData.EndDate = newEndDate;
      }

      if (newOrder) {
        getData.Order = newOrder;
      }

      const updated = await Banner.findByIdAndUpdate(
        req.params.id, // this req.params is what s used in collecting the id from the frontend to do the database operation
        { $set: getData },
        { returnDocument: "after" },
      );
      if (!updated) {
        return res.status(400).json({
          message: "Banner Doesnt exist",
        });
      }
      return res.status(200).json({
        message: "Banner has been updated",
        updated: updated,
      });
    } catch (error) {
      next(error);
    }
  }
  // CREATING FUNC FOR UPDATING THE BANNNER IMAGE

  static async updateBannerImage(req, res, next) {
    const NewImage = req.file;
    try {
      const bannerupdate = await Banner.findByIdAndUpdate(
        req.params.id,
        { $set: { Image: NewImage.path } },
        { returnDocument: "after" },
      );
      if (bannerupdate) {
        return res.status(200).json({
          message: "Banner Updated",
          bannerupdate: bannerupdate,
        });
      }
    } catch (error) {
      next(error);
    }
  }

  static async deleteBanner(req, res, next) {
    // This is the D in CRUD
    try {
      await Banner.findByIdAndDelete(req.params.id);
      return res.status(200).json({
        message: "Banner Deleted",
      });
    } catch (error) {
      next(error);
    }
  }
}
