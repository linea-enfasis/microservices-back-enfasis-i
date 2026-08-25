module.exports.FormateData = (data) => {
    if (data) return { data };
    throw new Error('Data Not found!');
};
