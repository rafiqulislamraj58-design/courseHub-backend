const getHealth = (req, res) => {
  res.status(200).json({
    success: true,
    message: "CourseHub API is running successfully",
    data: {
      status: "OK",
      timestamp: new Date().toISOString(),
    },
  });
};

export default getHealth;