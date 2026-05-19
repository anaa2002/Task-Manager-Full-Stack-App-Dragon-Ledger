// filter, search, sort, paginate.
export function paginate(page = 1, limit = 10) {
  const skip = (page - 1) * limit;
  return skip;
}

// { priority[gte]: 2 }
export function filterQuery(query, fields) {
  const removeFields = ["search", "sort", "limit", "fields", "page"];
  removeFields.forEach((field) => delete query[field]);
  const mongoQueryObj = {};
  const operators = {
    gte: "$gte",
    gt: "$gt",
    lte: "$lte",
    lt: "$lt",
  };

  const mongoRegex = /^(.+)\[(gte|gt|lte|lt)\]$/;
  for (const [key, value] of Object.entries(query)) {
    const match = key.match(mongoRegex);
    if (match) {
      const field = match[1];
      const operator = operators[match[2]];
      mongoQueryObj[field] = {
        ...mongoQueryObj[field],
        [operator]: Number(value),
      };
    } else {
      mongoQueryObj[key] = value;
    }
  }

  const filter = searchQuery(query, fields, mongoQueryObj);
  return filter;
}

export function sortQuery(query) {
  const sort = query?.sort;
  if (!sort) return "-createdAt";
  return sort.split(",").join(" ");
}

export function searchQuery(query, fields, filter = {}) {
  const { search } = query;
  if (search) {
    const searchQueryObj = { $regex: search, $options: "i" };
    filter.$or = fields.map((field) => ({ [field]: searchQueryObj }));
  }
  console.log(filter);
  return filter;
}
