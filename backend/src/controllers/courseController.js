import db from "../config/database.js";

export const getCourses = (req, res) => {
  try {
    const {
      search = "",
      grade,
      subject,
      minPrice,
      maxPrice,
      minRating,
      sort = "default",
      page = 1,
      limit = 6,
    } = req.query;

    const conditions = [];
    const params = {};

    if (search.trim()) {
      conditions.push(`
        (
          LOWER(name) LIKE LOWER(@search)
          OR LOWER(subject) LIKE LOWER(@search)
        )
      `);

      params.search = `%${search.trim()}%`;
    }

    if (grade) {
      conditions.push("grade = @grade");
      params.grade = grade;
    }

    if (subject) {
      conditions.push("subject = @subject");
      params.subject = subject;
    }

    if (minPrice) {
      conditions.push("price >= @minPrice");
      params.minPrice = Number(minPrice);
    }

    if (maxPrice) {
      conditions.push("price <= @maxPrice");
      params.maxPrice = Number(maxPrice);
    }

    if (minRating) {
      conditions.push("teacher_rating >= @minRating");
      params.minRating = Number(minRating);
    }

    const whereClause =
      conditions.length > 0
        ? `WHERE ${conditions.join(" AND ")}`
        : "";

    let orderClause = "ORDER BY created_at DESC";

    if (sort === "price_asc") {
      orderClause = "ORDER BY price ASC";
    }

    if (sort === "price_desc") {
      orderClause = "ORDER BY price DESC";
    }

    if (sort === "rating_desc") {
      orderClause = "ORDER BY teacher_rating DESC";
    }

    const pageNumber = Math.max(Number(page), 1);
    const limitNumber = Math.min(Math.max(Number(limit), 1), 50);
    const offset = (pageNumber - 1) * limitNumber;

    const totalResult = db
      .prepare(`
        SELECT COUNT(*) AS total
        FROM courses
        ${whereClause}
      `)
      .get(params);

    const courses = db
      .prepare(`
        SELECT
          id,
          name,
          subject,
          grade,
          price,
          teacher_name,
          teacher_rating,
          description
        FROM courses
        ${whereClause}
        ${orderClause}
        LIMIT @limit
        OFFSET @offset
      `)
      .all({
        ...params,
        limit: limitNumber,
        offset,
      });

    const total = totalResult.total;

    res.json({
      courses,
      pagination: {
        page: pageNumber,
        limit: limitNumber,
        total,
        totalPages: Math.ceil(total / limitNumber),
        hasNextPage: pageNumber < Math.ceil(total / limitNumber),
        hasPreviousPage: pageNumber > 1,
      },
    });
  } catch (error) {
    console.error("Course search error:", error);

    res.status(500).json({
      message: "Failed to fetch courses",
    });
  }
};