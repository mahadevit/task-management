import React, { useEffect } from 'react'
import { fetchProjects, deleteProjects,setEditProject} from '../projects/projectSlice'
import { useDispatch, useSelector } from 'react-redux';

const ProjectTable = () => {
  const dispatch = useDispatch();
  const { projectList = [] } = useSelector((state) => state.projects);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch])

  const handleEdit=(project)=>{
    dispatch(setEditProject(project)); 
  }
  const handleDelete=async(id)=>{
    if(window.confirm("Are you sure you want to delete this projects")){
      await dispatch(deleteProjects(id));
     // dispatch(fetchProjects());
    }
  }
  return (
    <div>
      <table  className="table-modern">
        <thead>
          <tr>
            <th>Project ID</th>
            <th>Project Name</th>
            <th>Client Name</th>
            <th>Description</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {projectList.length > 0 ?(
            projectList.map((project)=>(
              <tr key={project.id}>
                <td>{project.id}</td>
                <td>{project.projectname}</td>
                 <td>{project.clientname}</td>
                 <td>{project.task}</td>
                 <td>{project.startdate}</td>
                 <td>{project.enddate}</td>
                 <td>{project.status}</td>
                 <td>
                  <button type="button" onClick={()=>handleEdit(project)}
                  className='btn btn-primary editBtn'>
                      <i className='fa fa-pencil'></i>
                  </button>
                  <button type="button" onClick={()=>handleDelete(project.id)}
                  className='btn btn-danger deleteBtn'>
                      <i className='fa fa-trash'></i>
                  </button>
                 </td>
              </tr>
            ))):(
              <tr>
                <td colSpan="8" style={{textAlign:"center"}}>No Projects Found</td>
              </tr>
            )
          }
         
        </tbody>
      </table>
    </div>
  )
}

export default ProjectTable
