const items = require('../items');

// Options for get all items
// this allows you to define the schema for the response, which is used for validation and serialization
// In express this is like the chained .select statements on the route handler that allow you to omit certain fields from the response
const getItemsOpts = {
    schema: {
        response: {
            200: {
                type: 'array',
                items: {
                    type: 'object',
                    properties: {
                        // id: { type: 'number' },
                        name: { type: 'string' }
                    }
                }
            }
        }
    }   
}
const getItemOpt = {
    schema: {
        response: {
            200: {
                    type: 'object',
                    properties: {
                        // id: { type: 'number' },
                        name: { type: 'string' }
                    }
                }
        }
    }   
}

function itemRoutes(fastify, options, done) {
    fastify.get('/items',getItemsOpts, async (request, reply) => {
        return items;
    })
    
    fastify.get('/items/:id',getItemOpt, async (request, reply) => {
        const id = request.params.id;
        const item = items.find(item => item.id === +id);
        return item;
    })
    
    done();
}

module.exports = itemRoutes;    