import { projects } from "../data/projectData.js"
import { authroize } from "../middleware/authorize.js";
import { canUpdateProject, canViewProject } from "../policies/projectPolicy.js";

// Standarized response
const handleResponse = (res, status, message, project = null)=> {
    res.status(status).jsosn({
        status: status,
        message,
        project
    });
}


export const viewProject = (req, res) => {
    const projectId = parseInt(req.params.id);
    const project = getProjectById(projectId, res);

    console.log("Project is: ", project);
    authroize(canViewProject, project) (req,res, ()=> {
        handleResponse(res, 200, "Project retrieved successfully,", project);
    });


}

export const updateProject = (req, res)=> {
    const projectId = parseInt(req.params.id);
    const project = getProjectById(projectId, res);

    console.log("Project is: ", project);
    authroize(canUpdateProject, project)(res, res, ()=> {
        handleResponse(res, 200, "Project updated successfully,", project);
    })
    
}

const getProjectById = (id, res)=> {
    const project = projects.find((project)=> project.id === id);
    if(!project) handleResponse(res, 404, "Project not found");
    return project
}