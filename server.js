const fastify = require('fastify')({ logger: true })
// how we mount routes in fastify
// express it looks like this app.use('/items', itemRoutes)
fastify.register(require('./routes/items'));
// const items = require('./items')
// Declare a route
fastify.get('/', async (request, reply) => {
  return { hello: 'world' }
})

fastify.route({
    method: 'GET',
    url: '/route',
    handler: async (request, reply) => {
        return { route: 'route' }
    }
})  
fastify.get('/:name', async (request, reply) => {
    console.log(request.params.name)
  return { hello: request.params.name }
})

// Moved to seperate routes file
// fastify.get('/items', async (request, reply) => {
//     reply.send(items);
// })
// fastify.get('/items/:id', async (request, reply) => {
//     const id = request.params.id;
//     const item = items.find(item => item.id === +id);
//     reply.send(item);
// })

// Run the server!
const start = async () => {
  try {
    await fastify.listen({ port: 3000 })
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}
start()