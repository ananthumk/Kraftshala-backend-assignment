function validateUserInput(data){
    if(!data.name || typeof data.name !== 'string'){
        throw new Error('Name is required and should be string')
    }    
    if(!data.email || typeof data.email !== 'string'){
        throw new Error("Email is required and should be string")
    }

    if(!data.password || typeof data.password !== 'string'){
        throw new Error("Password is required")
    }

    return data 
}

function validateLogin(data){
    if(!data.email || typeof data.email !== 'string'){
        throw new Error("Email is required and should be string")
    }

    if(!data.password || typeof data.password !== 'string'){
        throw new Error("Password is required")
    }
    return data
}

module.exports = { validateUserInput, validateLogin} 