import Database from '@shared/database';
import { Categories } from '@type/categories';

const getCategories = async () => {
    return await Database.category.findMany({
        where: {
            name: {
                not: Categories.NO_SELECTED,
            },
        }
    });
}

export default {
    getCategories,
};