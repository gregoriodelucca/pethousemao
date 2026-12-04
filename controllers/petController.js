const Pet = require('../models/petModel');
const crmService = require('../services/crmService');

module.exports = {
  index: async (req, res) => {
    const pets = await Pet.listarTodos();
    res.render('index', { pets });
  },

  store: async (req, res) => {
    const { name, species, age, breed, owner_name, owner_contact } = req.body;
    await Pet.criar({ name, species, age: Number(age), breed, owner_name, owner_contact });

    const statusCrm = await crmService.enviarLeadParaCRM({ name, species, age, breed, owner_name, owner_contact });
    const pets = await Pet.listarTodos();

    res.render('partials/petList', {
      pets,
      crmSincronizado: statusCrm.sucesso
    });
  },

  destroy: async (req, res) => {
    const { id } = req.params;
    await Pet.excluir(id);
    const pets = await Pet.listarTodos();
    res.render('partials/petList', { pets });
  }
};
