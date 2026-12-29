import type { PmEditorState, PmEditorView } from '@type-editor/editor-types';
import type { MarkType, NodeType, Schema } from '@type-editor/model';

import { MenuItem } from '../../menubar/MenuItem';
import type { MenuItemSpec } from '../../types/MenuItemSpec';

type StaticSpec = Pick<MenuItemSpec, 'title' | 'label' | 'icon' | 'class' | 'css' | 'select'>;
type BoundSpec = Pick<MenuItemSpec, 'run' | 'enable' | 'active' | 'render'>;

/**
 * Creates a menu item whose behavior is resolved against the schema of the editor it is used in,
 * so that extended or custom schemas work without passing node/mark types explicitly.
 *
 * @param staticSpec - Schema independent parts of the menu item.
 * @param bind - Builds the behavior for a schema. Return `null` if the schema lacks required types;
 *               the item is then permanently disabled.
 */
export function schemaBoundItem(staticSpec: StaticSpec,
                                bind: (schema: Schema) => BoundSpec | null): MenuItem {
    const cache = new WeakMap<Schema, BoundSpec | null>();
    const resolve = (schema: Schema): BoundSpec | null => {
        if (!cache.has(schema)) {
            cache.set(schema, bind(schema));
        }
        return cache.get(schema);
    };

    return new MenuItem({
        ...staticSpec,
        run: (state, dispatch, view, event): boolean => resolve(state.schema)?.run(state, dispatch, view, event) ?? false,
        enable: (state: PmEditorState): boolean => {
            const bound: BoundSpec | null = resolve(state.schema);
            return bound ? (bound.enable ? bound.enable(state) : true) : false;
        },
        active: (state: PmEditorState): boolean => resolve(state.schema)?.active?.(state) ?? false,
        render: (view: PmEditorView): HTMLElement | null => resolve(view.state.schema)?.render?.(view) ?? null,
    });
}

/**
 * Returns the given node type, or the node type with the given name from the schema.
 */
export function nodeTypeOf(schema: Schema, name: string, override?: NodeType): NodeType | undefined {
    return override === undefined ? schema.nodes[name] : override;
}

/**
 * Returns the given mark type, or the mark type with the given name from the schema.
 */
export function markTypeOf(schema: Schema, name: string, override?: MarkType): MarkType | undefined {
    return override === undefined ? schema.marks[name] : override;
}
