import Fastify from 'fastify';

const app = Fastify();

app.get('/', async () => {
    return { message: 'API Listanois rodando' };
});


app.listen({ port: 3333}).then(() => {
    console.log('API Listanois rodando na porta 3333');
});
