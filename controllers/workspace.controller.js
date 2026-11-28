import Workspace from "../models/workspace.js";

// 1. Create Workspace
export const createWorkspace = async (req, res) => {
  try {
    const { name, ownerId } = req.body; // In production, ownerId typically comes from authenticated req.user

    if (!name || !ownerId) {
      return res.status(400).json({
        success: false,
        message: "Workspace name and ownerId are required",
      });
    }

    const newWorkspace = new Workspace({
      name,
      owner: ownerId,
      members: [{ userId: ownerId, role: "admin" }],
    });

    const savedWorkspace = await newWorkspace.save();
    res.status(201).json({ success: true, data: savedWorkspace });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get All Workspaces (filtered by userId from query params )
export const getUserWorkspaces = async (req, res) => {
  try {
    const { userId } = req.query;
    const filter = { isDeleted: false };

    if (userId) {
      filter["members.userId"] = userId;
    }

    const workspaces = await Workspace.find(filter);
    res.status(200).json({ success: true, data: workspaces });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Single Workspace by UserID
export const getWorkspaceById = async (req, res) => {
  try {
    const { id } = req.params;
    const workspace = await Workspace.findOne({ _id: id, isDeleted: false });

    if (!workspace) {
      return res.status(404).json({ success: false, message: "Workspace not found" });
    }

    res.status(200).json({ success: true, data: workspace });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 2. Update Workspace
export const updateWorkspace = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ success: false, message: "Workspace name is required" });
    }

    const updatedWorkspace = await Workspace.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { name },
      { returnDocument: "after", runValidators: true }
    );

    if (!updatedWorkspace) {
      return res.status(404).json({ success: false, message: "Workspace not found" });
    }

    res.status(200).json({ success: true, data: updatedWorkspace });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 3. Delete Workspace (Soft Delete)
export const deleteWorkspace = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedWorkspace = await Workspace.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { isDeleted: true },
      { returnDocument: "after" }
    );

    if (!deletedWorkspace) {
      return res.status(404).json({ success: false, message: "Workspace not found" });
    }

    res.status(200).json({ success: true, message: "Workspace successfully deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 4a. Get Workspace Members
export const getWorkspaceMembers = async (req, res) => {
  try {
    const { id } = req.params;
    const workspace = await Workspace.findOne({ _id: id, isDeleted: false });

    if (!workspace) {
      return res.status(404).json({ success: false, message: "Workspace not found" });
    }

    res.status(200).json({ success: true, data: workspace.members });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 4b. Add Workspace Member
export const addWorkspaceMember = async (req, res) => {
  try {
    const { id } = req.params; // Workspace ID
    const { userId, role } = req.body;

    if (!userId) {
      return res.status(400).json({ success: false, message: "userId is required" });
    }

    const workspace = await Workspace.findOne({ _id: id, isDeleted: false });
    if (!workspace) {
      return res.status(404).json({ success: false, message: "Workspace not found" });
    }

    // Check if user is already a member
    const exists = workspace.members.some((m) => m.userId.toString() === userId);
    if (exists) {
      return res.status(400).json({ success: false, message: "User is already a member" });
    }

    workspace.members.push({ userId, role: role || "member" });
    await workspace.save();

    res.status(200).json({ success: true, data: workspace });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 4c. Update Workspace Member Role
export const updateWorkspaceMemberRole = async (req, res) => {
  try {
    const { id, userId } = req.params;
    const { role } = req.body;

    if (!role) {
      return res.status(400).json({ success: false, message: "Role is required" });
    }

    const workspace = await Workspace.findOne({ _id: id, isDeleted: false });
    if (!workspace) {
      return res.status(404).json({ success: false, message: "Workspace not found" });
    }

    const member = workspace.members.find((m) => m.userId.toString() === userId);
    if (!member) {
      return res.status(404).json({ success: false, message: "Member not found in workspace" });
    }

    member.role = role;
    await workspace.save();

    res.status(200).json({ success: true, data: workspace });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 4d. Remove Workspace Member
export const removeWorkspaceMember = async (req, res) => {
  try {
    const { id, userId } = req.params;

    const workspace = await Workspace.findOne({ _id: id, isDeleted: false });
    if (!workspace) {
      return res.status(404).json({ success: false, message: "Workspace not found" });
    }

    if (workspace.owner.toString() === userId) {
      return res.status(400).json({ success: false, message: "Cannot remove the workspace owner" });
    }

    const initialLength = workspace.members.length;
    workspace.members = workspace.members.filter((m) => m.userId.toString() !== userId);

    if (workspace.members.length === initialLength) {
      return res.status(404).json({ success: false, message: "Member not found in workspace" });
    }

    await workspace.save();
    res.status(200).json({ success: true, message: "Member removed successfully", data: workspace });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 5. Workspace Switching Context
export const switchWorkspace = async (req, res) => {
  try {
    const { id } = req.params; // Targeted workspace ID to switch to
    const { userId } = req.body; // The user requesting the switch

    if (!userId) {
      return res.status(400).json({ success: false, message: "userId is required" });
    }

    const workspace = await Workspace.findOne({ _id: id, isDeleted: false });
    if (!workspace) {
      return res.status(404).json({ success: false, message: "Workspace not found" });
    }

    // Verify user belongs to the workspace they want to switch to
    const isMember = workspace.members.some((m) => m.userId.toString() === userId);
    if (!isMember) {
      return res.status(403).json({ success: false, message: "Access denied to this workspace" });
    }

    // Server acknowledges switch. In an ideal setup, you would sign a new JWT or update session here.
    res.status(200).json({
      success: true,
      message: `Switched active context successfully to workspace: ${workspace.name}`,
      activeWorkspaceId: workspace._id,
      workspace,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

