const masterCheckbox =
    document.getElementById(
        "layer-difficulties"
    );

const childCheckboxes =
    document.querySelectorAll(
        ".difficulty-child"
    );
const checkboxes =
    document.querySelectorAll(
        '.layer-checkbox'
    );
    
function updateLayer(checkbox)
{
    const layerId =
        checkbox.dataset.layer;

    const layer =
        document.getElementById(
            layerId
        );

    layer.classList.toggle(
        "hidden",
        !checkbox.checked
    );
}

childCheckboxes.forEach(cb =>
{
    cb.addEventListener(
        "change",
        () =>
        {
            updateLayer(cb);

            const allChecked =
                [...childCheckboxes]
                    .every(c => c.checked);

            masterCheckbox.checked =
                allChecked;
        }
    );

    updateLayer(cb);
});

checkboxes.forEach(cb => {

    cb.addEventListener(
        "change",
        () => {
            updateLayer(cb);
        }
    );

    updateLayer(cb);

});

masterCheckbox.addEventListener(
    "change",
    () =>
    {
        childCheckboxes.forEach(cb =>
        {
            cb.checked =
                masterCheckbox.checked;

            updateLayer(cb);
        });
    }
);