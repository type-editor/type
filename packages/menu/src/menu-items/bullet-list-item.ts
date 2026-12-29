import type { PmEditorState } from '@type-editor/editor-types';
import type { NodeType } from '@type-editor/model';
import { wrapInList } from '@type-editor/schema';
import { isInNodeType } from '@type-editor/util';

import { icons } from '../icons/icons';
import { MenuItem } from '../menubar/MenuItem';
import { documentIsNotEmpty } from './util/document-is-not-empty';
import { isInList } from './util/is-in-list';
import { nodeTypeOf, schemaBoundItem } from './util/schema-bound-item';


/**
 * Menu item for the `bulletList` command.
 *
 * @param ulNodeType - Defaults to the `bullet_list` node of the editor's schema.
 * @param olNodeType - Defaults to the `ordered_list` node of the editor's schema.
 */
export function bulletListItem(title = 'Bullet List',
                               ulNodeType?: NodeType,
                               olNodeType?: NodeType): MenuItem {
    return schemaBoundItem({ title, label: title, icon: icons.bulletList }, (schema) => {
        const ul: NodeType | undefined = nodeTypeOf(schema, 'bullet_list', ulNodeType);
        const ol: NodeType | undefined = nodeTypeOf(schema, 'ordered_list', olNodeType);
        if (!ul || !ol) {
            return null;
        }
        return {
            run: wrapInList(ul),
            enable: (state: PmEditorState): boolean => documentIsNotEmpty(state) && (isInList(state, ul, ol) || wrapInList(ul)(state)),
            active: (state: PmEditorState): boolean => isInNodeType(state, ul),
        };
    });
}
