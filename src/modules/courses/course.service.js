import Course from "./course.model.js";
import ApiError from "../../utils/ApiError.js";

const generateSlug = (title) => {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
};

export const createCourse = async (courseData, instructorId) => {
  const { title } = courseData;

  const baseSlug = generateSlug(title);
  let slug = baseSlug;
  let count = 1;

  while (await Course.findOne({ slug })) {
    slug = `${baseSlug}-${count}`;
    count++;
  }

  const course = await Course.create({
    ...courseData,
    slug,
    instructor: instructorId,
    status: "pending",
  });

  return course;
};
export const updateCourse = async (courseId, instructorId, updateData) => {
  const course = await Course.findById(courseId);

  if (!course) {
    throw new ApiError(404, "Course not found");
  }

  if (course.instructor.toString() !== instructorId.toString()) {
    throw new ApiError(403, "You can only update your own courses");
  }

  const allowedFields = [
    "title",
    "description",
    "thumbnail",
    "price",
    "category",
    "level",
    "duration",
  ];

  allowedFields.forEach((field) => {
    if (updateData[field] !== undefined) {
      course[field] = updateData[field];
    }
  });

  if (updateData.title) {
    const baseSlug = generateSlug(updateData.title);
    let slug = baseSlug;
    let count = 1;

    while (
      await Course.findOne({
        slug,
        _id: { $ne: courseId },
      })
    ) {
      slug = `${baseSlug}-${count}`;
      count++;
    }

    course.slug = slug;
  }

  course.status = "pending";

  await course.save();

  return course;
};
export const deleteCourse = async (courseId, instructorId) => {
  const course = await Course.findById(courseId);

  if (!course) {
    throw new ApiError(404, "Course not found");
  }

  if (course.instructor.toString() !== instructorId.toString()) {
    throw new ApiError(403, "You can only delete your own courses");
  }

  await course.deleteOne();

  return course;
};
export const getAllCourses = async (query) => {
  const {
    search,
    category,
    level,
    sort = "newest",
    page = 1,
    limit = 10,
  } = query;

  const filter = {
    status: "published",
  };

  if (search) {
    filter.title = {
      $regex: search,
      $options: "i",
    };
  }

  if (category) {
    filter.category = category;
  }

  if (level) {
    filter.level = level;
  }

  const sortOptions = {
    newest: { createdAt: -1 },
    oldest: { createdAt: 1 },
    price_low: { price: 1 },
    price_high: { price: -1 },
  };

  const currentPage = Math.max(Number(page) || 1, 1);
  const perPage = Math.min(Math.max(Number(limit) || 10, 1), 50);
  const skip = (currentPage - 1) * perPage;

  const [courses, totalCourses] = await Promise.all([
    Course.find(filter)
      .populate("instructor", "name avatar")
      .sort(sortOptions[sort] || sortOptions.newest)
      .skip(skip)
      .limit(perPage),

    Course.countDocuments(filter),
  ]);

  return {
    courses,
    pagination: {
      totalCourses,
      currentPage,
      totalPages: Math.ceil(totalCourses / perPage),
      limit: perPage,
    },
  };
};
export const getCourseById = async (courseId) => {
  const course = await Course.findOne({
    _id: courseId,
    status: "published",
  }).populate("instructor", "name avatar");

  if (!course) {
    throw new ApiError(404, "Course not found");
  }

  return course;
};
export const getMyCourses = async (instructorId, query) => {
  const {
    status,
    page = 1,
    limit = 10,
  } = query;

  const filter = {
    instructor: instructorId,
  };

  if (status) {
    filter.status = status;
  }

  const currentPage = Math.max(Number(page) || 1, 1);
  const perPage = Math.min(Math.max(Number(limit) || 10, 1), 50);
  const skip = (currentPage - 1) * perPage;

  const [courses, totalCourses] = await Promise.all([
    Course.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(perPage),

    Course.countDocuments(filter),
  ]);

  return {
    courses,
    pagination: {
      totalCourses,
      currentPage,
      totalPages: Math.ceil(totalCourses / perPage),
      limit: perPage,
    },
  };
};
export const getCoursesForAdmin = async (query) => {
  const filter = {};

  if (query.status) {
    filter.status = query.status;
  }

  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(query.limit) || 10));
  const skip = (page - 1) * limit;

  const [courses, totalCourses] = await Promise.all([
    Course.find(filter)
      .populate("instructor", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Course.countDocuments(filter),
  ]);

  return {
    courses,
    pagination: {
      totalCourses,
      currentPage: page,
      totalPages: Math.ceil(totalCourses / limit),
      limit,
    },
  };
};
export const updateCourseStatus = async (courseId, status, rejectionReason = "") => {
  const course = await Course.findById(courseId);

  if (!course) {
    throw new ApiError(404, "Course not found");
  }

  if (!["published", "rejected"].includes(status)) {
    throw new ApiError(400, "Invalid course status");
  }

  course.status = status;
  course.rejectionReason = status === "rejected" ? rejectionReason : "";

  await course.save();

  return course;
};