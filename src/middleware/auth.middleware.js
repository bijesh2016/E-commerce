const jwt = require("jsonwebtoken");
const { AppConfig, UserRoles } = require("../config/constants");
const authSvc = require("../modules/auth/auth.service");

// RBAC => role based access control 
const loginCheck = (role = null) => {
  // role is not null => this middleware will check if the logged in user have the role or not
  // role is null => this middleware will only check if user is logged in or not
  return async (req, res, next) => {
    try {
      let token = req.headers["authorization"] || null;
      if(!token) {
        throw {
          code: 401,
          message: "Token required",
          status: "AUTH_EMPTY_TOKEN"
        }
      } else {
        // Bearer => not attached
        // "Bearer token".split(" ") => ["Bearer", "token"].pop() => "token"
        token = token.split(" ").pop()
        // verify
        let data = jwt.verify(token, AppConfig.jwtSecret)
       
        if(data.typ === 'Bearer') {
          let user = await authSvc.getSingleUserByFilter({
            _id: data.sub
          })
          if(!user) {
            throw {
              code: 401, 
              message: "User not found",
              status: "AUTH_USER_NOT_FOUND"
            }
          } else {
            // req loggedIn user profile 
            req.loggedInUser = {
              _id: user._id, 
              name: user.name,
              email: user.email,
              image: user.image,
              address: user.address,
              role: user.role,
              gender: user.gender, 
              dob: user.dob,
              phone: user.phone,
              status: user.status
            }

            // login verification
            if(!role || user.role === UserRoles.ADMIN) {
              next()
            }else {
              // 
              if(role.includes(user.role)) {
                next()
              } else {
                throw {
                  code: 403, 
                  message: "Access denied",
                  status: "AUTH_ACCESS_DENIED"
                }
              }
            }
          }
        } else {
          throw {
            code: 401,
            message: "Unexpected token",
            status: "AUTH_BEARER_TOKEN_EXPECTED",
          };
        }
      
      }

    } catch(exception) {
      
      if (exception.name === "TokenExpiredError") {
        next({
          code: 401,
          message: "Token Expired",
          status: "AUTH_TOKEN_EXPIRED"
        })
      } else {
        // console.log(exception)
        next(exception)
      }
    }
  }
}
// loginCheck()
module.exports = loginCheck