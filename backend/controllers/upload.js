module.exports = {
  // Upload a single file
  uploadSingle: (req, res) => {
    if (!req.file) {
      return res.status(400).json({ message: 'Không có file nào được tải lên' });
    }
    // Return the path to the uploaded file
    res.json({
      message: 'Tải ảnh thành công',
      imageUrl: `/${req.file.path.replace(/\\/g, '/')}`
    });
  }
};
