// fetch('https://catfact.ninja/fact')
//     .then(response => response.json())
//     .then(data => console.log(data))

async function getData() {
    try {
        const resp = await fetch('https://autotools.brightcoding.dev/api/torque-specs');
        const data1 = await resp.json();
        const cont = document.getElementById('facts');

        for (const spec of data1.specs) {
            const div = document.createElement('div');
            div.className = 'oneFact';

            const brand = document.createElement('p');
            brand.className = 'brand';
            brand.innerText = `brand - ${spec.brand}`;

            const model = document.createElement('p');
            model.className = 'model';
            model.innerText = `model - ${spec.model}`;

            const openBtn = document.createElement('button');
            openBtn.className = 'buttons';
            openBtn.innerText = 'Подробнее...';

            // Собираем карточку и добавляем в контейнер
            div.append(brand, model, openBtn);
            cont.append(div);

            // Создаём модальное окно
            const modal = document.createElement('dialog');
            modal.className = 'Dialogs';
            modal.innerHTML = GetCar(spec.id, spec.brand, spec.model);

            // Добавляем в body ТОЛЬКО модальное окно
            document.body.append(modal);

            openBtn.addEventListener('click', () => modal.showModal());

            const closeBtn = modal.querySelector('.js-modal-close');
            if (closeBtn) {
                closeBtn.addEventListener('click', () => modal.close());
            }

            modal.addEventListener('click', (e) => {
                if (e.target === modal) modal.close();
            });
        }
    } catch (error) {
        console.log(error);
    }
}

async function GetCar(id, get_brand, get_model) {
    try{
        let response = await fetch(`https://autotools.brightcoding.dev/api/vehicles/${id}/engine`)
        let data = await response.json()
        let charac = data.data.items

        return innerHTML = `
        <p className = 'brand'>brand - ${get_brand}</p>
        <p className = 'model'>model - ${get_model}</p>
        <p className = 'aspiration'>aspiration - ${charac.aspiration}</p>
        <p className = 'configuration'>configuration - ${charac.configuration}</p>
        <p className = 'charac.cylinders'>charac.cylinders - ${charac.cylinders}</p>
        <p className = 'displacement_cc'>displacement_cc - ${charac.displacement_cc}</p>
        <p className = 'fuel_type'>fuel_type - ${charac.fuel_type}</p>
        <p className = 'power_hp'>power_hp - ${charac.power_hp}</p>
        <p className = 'torque_nm'>torque_nm - ${charac.torque_nm}</p>
        `

    }
    catch (error){
        console.log(error)
    }
    
}

getData()