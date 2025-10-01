const rolePermission = {
    admin:["create_all","update_all","delete_all","read_all"],
    manager:["read_all","update_all"],
    user:["read_own","create_own","delete_own","update_own"]
};

module.exports = rolePermission ;