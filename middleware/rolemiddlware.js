const roleAndPermissionMiddleware = (requiredRoles = [] , requiredPermissions = [])=>{
    return (req,res,next)=>{
        
        // checking for user is loged in or logged out
        if(!req.user){
            return res.status(401).json({ success:false, message:"user is not Authenticated"})
        }

        const userRole = req.user.role;

        // check role 
        if(!requiredRoles.includes(userRole)){
            return res.status(403).json({success:false,message:"Access denied :no role matches"})
        }

        const userPermission = req.user.permissions || [];

        //check permission every permisson should be match

        const hasPermission = requiredPermissions.every(p => userPermission.includes(p));
        if(!hasPermission){
            return res.status(403).json({success:false,message:"Access denied: permission is not matched"})
        }

        next();
    }

    
};

module.exports = roleAndPermissionMiddleware;