import * as sseguridad from "../services/seguridad.service.js";
import * as auth from "../config/auth.js";

export const login = function(req, res) {
    console.log("------------controller------------");
    const reqUsuario=req.body;
    console.log(reqUsuario);
    
    sseguridad.login(reqUsuario)
    .then(usuarios => {
        if(usuarios[0]){
            if(usuarios[0].password==reqUsuario.password){
                let token=auth.generateToken(usuarios[0]);
                let refreshToken=auth.generateRefreshToken(usuarios[0]);
                console.log("token: "+token);
                console.log("refreshToken: "+refreshToken);
                res.json( { token, 
                            refreshToken, 
                        "user":{"id_usuario":usuarios[0].id_usuario, "email":usuarios[0].email, "rol":usuarios[0].rol}
                        } );
            }else{
                res.status(403).json( {"error":"Acceso no autorizado"} );
            }
        }
        else
            res.status(403).json( {"error":"Acceso no autorizado"} );
    })
    .catch(err => {
        console.log(err);
        res.status(500).json({"error":"Error obteniendo registros"});
    });
};



export const refreshToken = function(req, res) {
    console.log("------------controller------------");
    const {refreshToken}=req.body;
    console.log(refreshToken);

    if (!refreshToken){
        return res.status(401).json({"error":"Refresh token requerido"});
    }

    const decoded = auth.verifyRefreshToken(refreshToken);
    console.log(decoded);

    sseguridad.findById(decoded.id_usuario)
    .then(usuarios => {
        if(usuarios[0]){
            let token=auth.generateToken(usuarios[0]);
            console.log("token: "+token);
            res.json( { token, 
                    "user":{"id_usuario":usuarios[0].id_usuario, "email":usuarios[0].email, "rol":usuarios[0].rol}
                    } );
        }
        else
            res.status(403).json( {"error":"Acceso no autorizado"} );
    })
    .catch(err => {
        console.log(err);
        res.status(500).json({"error":"Error obteniendo registros"});
    });
};
