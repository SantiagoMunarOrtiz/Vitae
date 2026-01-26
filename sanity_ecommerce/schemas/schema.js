import createSchema from 'part:@sanity/base/schema-creator';
import schemaTypes from 'all:part:@sanity/base/schema-type';

import product from './product';
import banner from './banner';
import order from './order';
import contact from './contact';

export default createSchema({
  name: 'default',
  types: schemaTypes.concat([ product, banner, order, contact ]),
})
  