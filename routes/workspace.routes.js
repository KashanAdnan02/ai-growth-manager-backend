import express from "express";
import {
  createWorkspace,
  getUserWorkspaces,
  getWorkspaceById,
  updateWorkspace,
  deleteWorkspace,
  getWorkspaceMembers,
  addWorkspaceMember,
  updateWorkspaceMemberRole,
  removeWorkspaceMember,
  switchWorkspace,
} from "../controllers/workspace.controller.js";

const router = express.Router();

// Workspace CRUD
router.post("/", createWorkspace);                              // Create workspace
router.get("/", getUserWorkspaces);                             // Get all workspaces (or filter by ?userId=...)
router.get("/:id", getWorkspaceById);                           // Get single workspace by ID
router.put("/:id", updateWorkspace);                            // Update workspace
router.delete("/:id", deleteWorkspace);                         // Soft delete workspace

// Workspace Members Management
router.get("/:id/members", getWorkspaceMembers);                // List members of a workspace
router.post("/:id/members", addWorkspaceMember);                // Add member to workspace
router.patch("/:id/members/:userId", updateWorkspaceMemberRole);// Update a member's role
router.delete("/:id/members/:userId", removeWorkspaceMember);   // Remove a member from workspace

// Workspace Switching
router.post("/switch/:id", switchWorkspace);                    // Switch active workspace

export default router;
