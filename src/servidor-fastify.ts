import fastify from "fastify";

const servidor  = fastify({
    logger: true
})

servidor.get('/beitHakedoshim',function controlador(req,res){
    const saudacao = 'bem vindo ao servidor node.js com typescript'
    return res.send(saudacao)
})

servidor.listen({
    port: 3000
})