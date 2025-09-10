import User from '../models/userModel.js';

// @desc    Get current user's profile
// @route   GET /api/users/profile
// @access  Private
export const getUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id);
  if (user) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      course: user.course,
      role: user.role,
      enrollmentDate: user.enrollmentDate
    });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
export const updateUserProfile = async (req, res) => {
    const user = await User.findById(req.user._id);
    if (user) {
        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;
        user.course = req.body.course || user.course;
        if (req.body.password) {
            user.password = req.body.password;
        }
        const updatedUser = await user.save();
        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            course: updatedUser.course,
            role: updatedUser.role,
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// --- Admin Controllers ---

// @desc    Get all students
// @route   GET /api/users
// @access  Private/Admin
export const getStudents = async (req, res) => {
    const users = await User.find({ role: 'Student' });
    res.json(users);
};

// @desc    Delete a student
// @route   DELETE /api/users/:id
// @access  Private/Admin
export const deleteStudent = async (req, res) => {
    const user = await User.findById(req.params.id);
    if (user) {
        await user.deleteOne();
        res.json({ message: 'User removed' });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// @desc    Update a student by ID
// @route   PUT /api/users/:id
// @access  Private/Admin
export const updateStudent = async (req, res) => {
    const user = await User.findById(req.params.id);
    if (user) {
        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;
        user.course = req.body.course || user.course;
        const updatedUser = await user.save();
        res.json(updatedUser);
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};