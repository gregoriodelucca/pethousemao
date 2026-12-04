module.exports = {
  enviarLeadParaCRM: async (dadosPet) => {
    const crmUrl = process.env.CRM_WEBHOOK_URL;
    if (!crmUrl) {
      return { sucesso: false, motivo: 'URL do CRM não configurada' };
    }

    try {
      const response = await fetch(crmUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.CRM_TOKEN || ''}`
        },
        body: JSON.stringify({
          owner_name: dadosPet.owner_name,
          owner_contact: dadosPet.owner_contact,
          pet_name: dadosPet.name,
          pet_species: dadosPet.species,
          pet_age: dadosPet.age,
          pet_breed: dadosPet.breed,
          origem: 'Pethousema'
        })
      });

      return { sucesso: response.ok };
    } catch (erro) {
      console.error('Erro CRM:', erro.message);
      return { sucesso: false };
    }
  }
};
