# Metaobject Definitions (created in Admin → Content → Metaobjects, or via GraphQL Admin API)

Metaobjects don't live in theme code — they're data models you define once in the
Admin (or scripted via the GraphQL Admin API), then *reference* from Liquid.
Below are the two definitions this project uses, written as the GraphQL mutations
you'd actually run (e.g. via `shopify api` in CLI, a private app, or Admin UI).

---

## 1. Designer Profile

```graphql
mutation CreateDesignerProfileDefinition {
  metaobjectDefinitionCreate(definition: {
    type: "designer_profile"
    name: "Designer Profile"
    fieldDefinitions: [
      { key: "full_name", name: "Full Name", type: "single_line_text_field", required: true }
      { key: "bio", name: "Bio", type: "multi_line_text_field" }
      { key: "headshot", name: "Headshot", type: "file_reference" }
      { key: "specialties", name: "Specialties", type: "list.single_line_text_field" }
      { key: "portfolio_url", name: "Portfolio URL", type: "url" }
      { key: "featured_products", name: "Featured Products", type: "list.product_reference" }
    ]
  }) {
    metaobjectDefinition { id type }
    userErrors { field message }
  }
}
```

Then on the **Product** metafield definitions, add:

```graphql
mutation LinkProductToDesigner {
  metafieldDefinitionCreate(definition: {
    name: "Designer"
    namespace: "custom"
    key: "designer"
    type: "metaobject_reference"
    validations: [{ name: "metaobject_definition_type", value: "designer_profile" }]
    ownerType: PRODUCT
  }) {
    createdDefinition { id }
    userErrors { field message }
  }
}
```

This is the key mental shift from plain Metafields: a Metafield holds a *value*;
a Metaobject is a *reusable entity* with its own fields, and other resources
(products, pages, or nothing at all — standalone entries) hold a *reference* to it.

---

## 2. Store Locator (standalone metaobject, not attached to a resource)

```graphql
mutation CreateStoreLocationDefinition {
  metaobjectDefinitionCreate(definition: {
    type: "store_location"
    name: "Store Location"
    fieldDefinitions: [
      { key: "store_name", name: "Store Name", type: "single_line_text_field", required: true }
      { key: "address", name: "Address", type: "multi_line_text_field" }
      { key: "lat", name: "Latitude", type: "number_decimal" }
      { key: "lng", name: "Longitude", type: "number_decimal" }
      { key: "phone", name: "Phone", type: "single_line_text_field" }
      { key: "hours", name: "Hours", type: "multi_line_text_field" }
    ]
    access: { storefront: PUBLIC_READ }
  }) {
    metaobjectDefinition { id }
    userErrors { field message }
  }
}
```

Because it's standalone (no owner resource), you list entries in Liquid with
`shopify.metaobjects.store_location.values` — see `sections/store-locator.liquid`.
